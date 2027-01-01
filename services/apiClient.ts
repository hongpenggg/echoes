import type { z } from 'zod';
import { apiErrorBodySchema, type ApiErrorCode } from '../domain/api.js';

/** A failure that is safe to show to the user as it is. */
export class RequestError extends Error {
  constructor(
    readonly code: ApiErrorCode,
    message: string,
    readonly retryable: boolean,
    readonly requestId?: string,
  ) {
    super(message);
    this.name = 'RequestError';
  }
}

const CLIENT_TIMEOUT_MS = 65_000;

export async function postJson<S extends z.ZodType>(
  path: string,
  body: unknown,
  responseSchema: S,
  signal?: AbortSignal,
): Promise<z.output<S>> {
  const requestId = crypto.randomUUID();
  const timeout = AbortSignal.timeout(CLIENT_TIMEOUT_MS);
  let response: Response;
  let data: unknown;
  try {
    response = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Request-Id': requestId },
      body: JSON.stringify(body),
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    });
    data = await response.json().catch((e: unknown) => {
      if (e instanceof DOMException) throw e;
      return undefined;
    });
  } catch {
    if (signal?.aborted) throw new RequestError('aborted', 'Cancelled.', true, requestId);
    if (timeout.aborted) {
      throw new RequestError(
        'provider_timeout',
        'The AI service took too long to answer. Try again.',
        true,
        requestId,
      );
    }
    throw new RequestError(
      'network',
      'Could not reach Echoes. Check your connection, then try again.',
      true,
      requestId,
    );
  }

  if (!response.ok) {
    const parsed = apiErrorBodySchema.safeParse(data);
    if (parsed.success) {
      const { code, message, retryable } = parsed.data.error;
      throw new RequestError(code, message, retryable, parsed.data.error.requestId);
    }
    throw new RequestError(
      'provider_unavailable',
      'The AI service is unavailable right now. Try again shortly.',
      true,
      requestId,
    );
  }
  const parsed = responseSchema.safeParse(data);
  if (!parsed.success) {
    throw new RequestError(
      'invalid_output',
      'The AI reply could not be read, so it was not used. Try again.',
      true,
      requestId,
    );
  }
  return parsed.data;
}

export function toRequestError(e: unknown): RequestError {
  if (e instanceof RequestError) return e;
  return new RequestError('internal', 'Something went wrong. Try again.', true);
}
