import { ApiError } from './errors.js';
import { log } from './log.js';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}
export type ModelTier = 'opponent' | 'evaluator' | 'analysis';

export interface CompletionRequest {
  requestId: string;
  feature: string;
  tier: ModelTier;
  messages: ChatMessage[];
  maxTokens: number;
  temperature: number;
  /** Absolute time after which no more work should start. */
  deadline: number;
}
export type Provider = (request: CompletionRequest) => Promise<string>;

const ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';
const DEFAULT_MODEL = 'openrouter/free';
const ATTEMPT_TIMEOUT_MS = 40_000;
const MAX_ATTEMPTS = 3;

function apiKeys(): string[] {
  const e = process.env;
  return [e.OPENROUTER_API_KEY_1, e.OPENROUTER_API_KEY_2, e.OPENROUTER_API_KEY_3]
    .map((k) => k?.trim())
    .filter((k): k is string => Boolean(k));
}

export function modelFor(tier: ModelTier): string {
  const e = process.env;
  const specific = {
    opponent: e.OPENROUTER_MODEL_OPPONENT,
    evaluator: e.OPENROUTER_MODEL_EVALUATOR,
    analysis: e.OPENROUTER_MODEL_ANALYSIS,
  }[tier];
  return specific?.trim() || e.OPENROUTER_MODEL?.trim() || DEFAULT_MODEL;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Maps an upstream HTTP status to our error, or null when the response is usable. */
function classifyStatus(status: number): ApiError | null {
  if (status >= 200 && status < 300) return null;
  if (status === 429) return new ApiError('provider_rate_limited', `upstream ${status}`);
  if (status === 408 || status === 504)
    return new ApiError('provider_timeout', `upstream ${status}`);
  if (status >= 500) return new ApiError('provider_unavailable', `upstream ${status}`);
  if (status === 401 || status === 402 || status === 403) {
    return new ApiError('not_configured', `upstream ${status}`);
  }
  return new ApiError('internal', `upstream ${status}`);
}

interface UpstreamBody {
  model?: string;
  error?: { code?: number };
  usage?: { prompt_tokens?: number; completion_tokens?: number };
  choices?: Array<{
    finish_reason?: string;
    error?: { code?: number };
    message?: { content?: string | null; refusal?: string | null };
  }>;
}

/** Exported for tests: turns a parsed provider body into text or a distinct error. */
export function readCompletion(body: UpstreamBody): string {
  // OpenRouter can report an upstream failure inside a 200 response.
  const embedded = body.error ?? body.choices?.[0]?.error;
  if (embedded) {
    throw classifyStatus(embedded.code ?? 502) ?? new ApiError('provider_unavailable', 'embedded');
  }
  const choice = body.choices?.[0];
  if (choice?.message?.refusal || choice?.finish_reason === 'content_filter') {
    throw new ApiError('provider_refused');
  }
  if (choice?.finish_reason === 'length') throw new ApiError('truncated_output');
  const content = choice?.message?.content;
  if (!content?.trim()) throw new ApiError('invalid_output', 'empty completion');
  return content;
}

/**
 * Calls OpenRouter. Only transient failures are retried, moving to the next key
 * when one is rate limited or rejected. Key choice starts at random because
 * module state is not shared between serverless instances.
 */
export const openRouterProvider: Provider = async (request) => {
  const keys = apiKeys();
  if (keys.length === 0) throw new ApiError('not_configured', 'no API keys');
  let keyIndex = Math.floor(Math.random() * keys.length);
  const model = modelFor(request.tier);
  const tried = new Set<number>();
  const rejected = new Set<number>();
  /** What to report. One rejected key says little while another may work again soon. */
  let failure: ApiError | undefined;

  // Ends by itself: each pass returns, moves to an untried key or counts towards MAX_ATTEMPTS.
  for (let attempt = 1; ; attempt++) {
    tried.add(keyIndex);
    const remaining = request.deadline - Date.now();
    if (remaining < 3_000) break;
    const started = Date.now();
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${keys[keyIndex]}`,
          'Content-Type': 'application/json',
          ...(process.env.APP_URL ? { 'HTTP-Referer': process.env.APP_URL } : {}),
          'X-Title': 'Echoes of Wisdom',
        },
        body: JSON.stringify({
          model,
          messages: request.messages,
          temperature: request.temperature,
          max_tokens: request.maxTokens,
          response_format: { type: 'json_object' },
        }),
        signal: AbortSignal.timeout(Math.min(remaining, ATTEMPT_TIMEOUT_MS)),
      });
      const statusError = classifyStatus(response.status);
      if (statusError) {
        await response.body?.cancel();
        throw statusError;
      }
      let body: UpstreamBody;
      try {
        body = (await response.json()) as UpstreamBody;
      } catch (e) {
        if (e instanceof DOMException) throw e;
        throw new ApiError('provider_unavailable', 'unreadable body');
      }
      const content = readCompletion(body);
      log('info', {
        event: 'completion',
        requestId: request.requestId,
        feature: request.feature,
        model: body.model ?? model,
        attempt,
        latencyMs: Date.now() - started,
        promptTokens: body.usage?.prompt_tokens,
        completionTokens: body.usage?.completion_tokens,
      });
      return content;
    } catch (e) {
      const error =
        e instanceof ApiError
          ? e
          : e instanceof DOMException && (e.name === 'TimeoutError' || e.name === 'AbortError')
            ? new ApiError('provider_timeout')
            : new ApiError('provider_unavailable', 'network');
      log('warn', {
        event: 'completion_failed',
        requestId: request.requestId,
        feature: request.feature,
        model,
        attempt,
        code: error.code,
        detail: error.detail,
        latencyMs: Date.now() - started,
      });
      if (!failure || error.code !== 'not_configured') failure = error;
      if (error.code === 'not_configured') rejected.add(keyIndex);

      if (error.code === 'provider_rate_limited' || error.code === 'not_configured') {
        const untried = keys.findIndex((_, i) => !tried.has(i));
        if (untried !== -1) {
          keyIndex = untried;
          continue;
        }
      }
      const transient =
        failure.code === 'provider_unavailable' || failure.code === 'provider_rate_limited';
      if (!transient || attempt >= MAX_ATTEMPTS) break;
      if (rejected.has(keyIndex)) keyIndex = keys.findIndex((_, i) => !rejected.has(i));
      await sleep(400 * 2 ** (attempt - 1) + Math.random() * 300);
    }
  }
  throw failure ?? new ApiError('provider_unavailable', 'no time left');
};
