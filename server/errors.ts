import type { ApiErrorCode } from '../domain/api.js';

const DEFAULTS: Partial<
  Record<ApiErrorCode, { status: number; message: string; retryable: boolean }>
> = {
  invalid_request: {
    status: 400,
    message: 'This request could not be understood.',
    retryable: false,
  },
  method_not_allowed: { status: 405, message: 'Use POST for this address.', retryable: false },
  unsupported_media_type: { status: 415, message: 'Send JSON.', retryable: false },
  payload_too_large: {
    status: 413,
    message: 'This debate is too long to send in one request.',
    retryable: false,
  },
  rate_limited: {
    status: 429,
    message: 'You are sending requests quickly. Wait a moment, then try again.',
    retryable: true,
  },
  not_configured: {
    status: 503,
    message: 'The AI service is not set up on this server.',
    retryable: false,
  },
  provider_rate_limited: {
    status: 503,
    message: 'The AI service is at its limit right now. Try again in a minute.',
    retryable: true,
  },
  provider_unavailable: {
    status: 502,
    message: 'The AI service is unavailable right now. Try again shortly.',
    retryable: true,
  },
  provider_timeout: {
    status: 504,
    message: 'The AI service took too long to answer. Try again.',
    retryable: true,
  },
  provider_refused: {
    status: 422,
    message: 'The AI model declined to answer this. Try rephrasing your message.',
    retryable: false,
  },
  truncated_output: {
    status: 502,
    message: 'The AI reply was cut off before it finished. Try again.',
    retryable: true,
  },
  invalid_output: {
    status: 502,
    message: 'The AI reply could not be read, so it was not used. Try again.',
    retryable: true,
  },
  internal: { status: 500, message: 'Something went wrong on the server.', retryable: true },
};

/** An error whose message is safe to show. `detail` is for server logs only. */
export class ApiError extends Error {
  readonly status: number;
  readonly retryable: boolean;
  constructor(
    readonly code: ApiErrorCode,
    readonly detail?: string,
    message?: string,
  ) {
    const d = DEFAULTS[code] ?? DEFAULTS.internal!;
    super(message ?? d.message);
    this.status = d.status;
    this.retryable = d.retryable;
  }
}
