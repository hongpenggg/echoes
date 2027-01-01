import type { z } from 'zod';
import type { ApiErrorBody } from '../domain/api.js';
import { LIMITS } from '../domain/limits.js';
import { ApiError } from './errors.js';
import { log } from './log.js';
import { mockEnabled } from './mock.js';
import { parseModelOutput } from './parse.js';
import { openRouterProvider, type ChatMessage, type ModelTier, type Provider } from './provider.js';
import { InMemoryRateLimiter, type RateLimiter } from './rateLimit.js';

/** Vercel stops the function at 60s (see vercel.json); leave room to answer. */
const TIME_BUDGET_MS = 54_000;

const defaultLimiter = new InMemoryRateLimiter(20, 60_000);

export interface PreparedCall<Raw extends z.ZodType, Out> {
  messages: ChatMessage[];
  /** Shape the model must return. */
  output: Raw;
  /** Cross-checks the parsed output against the request and builds the response. */
  finish: (raw: z.output<Raw>) => Out;
  /** Raw output used when the mock provider is on. Goes through the same parsing. */
  mock: () => z.input<Raw>;
}

/** Identity helper: lets TypeScript infer `raw` in `finish` from `output`. */
export const prepared = <Raw extends z.ZodType, Out>(call: PreparedCall<Raw, Out>) => call;

export interface EndpointConfig<Req extends z.ZodType, Raw extends z.ZodType, Out> {
  feature: string;
  tier: ModelTier;
  request: Req;
  maxTokens: number;
  temperature: number;
  prepare: (request: z.output<Req>) => PreparedCall<Raw, Out>;
}

export interface EndpointDeps {
  provider?: Provider;
  limiter?: RateLimiter;
}

const json = (body: unknown, status: number, requestId: string, extra?: Record<string, string>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Request-Id': requestId,
      ...extra,
    },
  });

function requestIdFrom(request: Request): string {
  const supplied = request.headers.get('x-request-id');
  return supplied && /^[A-Za-z0-9_-]{8,64}$/.test(supplied) ? supplied : crypto.randomUUID();
}

function clientKey(request: Request): string {
  return (
    request.headers.get('x-real-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  );
}

/** Supporting abuse control only: headers can be forged outside a browser. */
function assertSameOrigin(request: Request): void {
  const origin = request.headers.get('origin');
  if (!origin) return;
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new ApiError('invalid_request', 'bad origin');
  }
  if (host && originHost !== host) throw new ApiError('invalid_request', 'cross-origin');
}

async function readBody(request: Request): Promise<unknown> {
  const type = request.headers.get('content-type') ?? '';
  if (!/^application\/json\b/i.test(type)) throw new ApiError('unsupported_media_type');
  const declared = Number(request.headers.get('content-length') ?? 0);
  if (declared > LIMITS.bodyBytes) throw new ApiError('payload_too_large');
  const text = await request.text();
  if (new TextEncoder().encode(text).length > LIMITS.bodyBytes) {
    throw new ApiError('payload_too_large');
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new ApiError('invalid_request', 'body is not JSON');
  }
}

/** Every AI feature goes through this one path: validate, limit, prompt, parse, cross-check. */
export function createEndpoint<Req extends z.ZodType, Raw extends z.ZodType, Out>(
  config: EndpointConfig<Req, Raw, Out>,
  deps: EndpointDeps = {},
): (request: Request) => Promise<Response> {
  const limiter = deps.limiter ?? defaultLimiter;
  const provider = deps.provider ?? openRouterProvider;

  return async (request) => {
    const requestId = requestIdFrom(request);
    const started = Date.now();
    const deadline = started + TIME_BUDGET_MS;
    try {
      if (request.method !== 'POST') throw new ApiError('method_not_allowed');
      assertSameOrigin(request);
      // Mock replies cost nothing, and a test run makes many of them.
      const unlimited = mockEnabled() && !deps.limiter;
      const verdict = unlimited ? undefined : await limiter.check(clientKey(request));
      if (verdict && !verdict.allowed) {
        const error = new ApiError('rate_limited');
        return json(errorBody(error, requestId), error.status, requestId, {
          'Retry-After': String(verdict.retryAfterSeconds),
        });
      }
      const parsed = config.request.safeParse(await readBody(request));
      if (!parsed.success) {
        const issue = parsed.error.issues[0];
        throw new ApiError('invalid_request', `${issue?.path.join('.')}:${issue?.code}`);
      }
      const call = config.prepare(parsed.data);
      const useMock = mockEnabled();

      let result: Out | undefined;
      // A malformed reply is worth one more try; anything else is already handled upstream.
      for (let attempt = 1; result === undefined; attempt++) {
        try {
          const raw = useMock
            ? JSON.stringify(call.mock())
            : await provider({
                requestId,
                feature: config.feature,
                tier: config.tier,
                messages: call.messages,
                maxTokens: config.maxTokens,
                temperature: config.temperature,
                deadline,
              });
          result = call.finish(parseModelOutput(raw, call.output));
        } catch (e) {
          const again =
            e instanceof ApiError &&
            (e.code === 'invalid_output' || e.code === 'truncated_output') &&
            attempt < 2 &&
            deadline - Date.now() > 10_000;
          if (!again) throw e;
          log('warn', {
            event: 'output_rejected',
            requestId,
            feature: config.feature,
            code: e.code,
            detail: e.detail,
          });
        }
      }
      log('info', {
        event: 'request_ok',
        requestId,
        feature: config.feature,
        status: 200,
        latencyMs: Date.now() - started,
      });
      return json(result, 200, requestId);
    } catch (e) {
      const error = e instanceof ApiError ? e : new ApiError('internal', (e as Error)?.name);
      log(error.status >= 500 ? 'error' : 'warn', {
        event: 'request_failed',
        requestId,
        feature: config.feature,
        status: error.status,
        code: error.code,
        detail: error.detail,
        latencyMs: Date.now() - started,
      });
      return json(errorBody(error, requestId), error.status, requestId);
    }
  };
}

function errorBody(error: ApiError, requestId: string): ApiErrorBody {
  return {
    error: {
      code: error.code,
      message: error.message,
      retryable: error.retryable,
      requestId,
    },
  };
}
