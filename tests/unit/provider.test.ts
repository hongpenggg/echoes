import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import {
  modelFor,
  openRouterProvider,
  readCompletion,
  type CompletionRequest,
} from '../../server/provider.js';

const ok = (content = '{"a":1}') =>
  new Response(JSON.stringify({ choices: [{ message: { content } }] }), { status: 200 });
const status = (code: number) => new Response('upstream secret body', { status: code });

const request = (): CompletionRequest => ({
  requestId: 'req-1',
  feature: 'test',
  tier: 'opponent',
  messages: [{ role: 'user', content: 'hi' }],
  maxTokens: 10,
  temperature: 0,
  deadline: Date.now() + 54_000,
});

function stub(...replies: Array<Response | Error | DOMException>) {
  const keys: string[] = [];
  const fetch = vi.fn(async (_url: string, init: RequestInit) => {
    keys.push(new Headers(init.headers).get('authorization')!.replace('Bearer ', ''));
    const next = replies.length > 1 ? replies.shift()! : replies[0]!;
    if (!(next instanceof Response)) throw next;
    // A fresh copy each time: cancelling one branch of a cloned body never settles.
    return new Response(await next.clone().text(), { status: next.status });
  });
  vi.stubGlobal('fetch', fetch);
  return { fetch, keys };
}

/** Runs the provider to completion with backoff sleeps skipped. */
async function run() {
  const result = openRouterProvider(request()).then(
    (value) => ({ value, code: undefined }),
    (e: { code: string }) => ({ value: undefined, code: e.code }),
  );
  await vi.runAllTimersAsync();
  return result;
}

describe('openRouter provider', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(Math, 'random').mockReturnValue(0);
    vi.stubEnv('OPENROUTER_API_KEY_1', 'k1');
    vi.stubEnv('OPENROUTER_API_KEY_2', 'k2');
    vi.stubEnv('OPENROUTER_API_KEY_3', 'k3');
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([429, 401, 402, 403])('moves to the next key on %i', async (code) => {
    const { keys } = stub(status(code), status(code), ok());
    expect((await run()).value).toBe('{"a":1}');
    expect(keys).toEqual(['k1', 'k2', 'k3']);
  });

  it.each([
    [429, 'provider_rate_limited'],
    [401, 'not_configured'],
    [500, 'provider_unavailable'],
  ])('gives up after three attempts on %i', async (code, expected) => {
    const { fetch } = stub(status(code));
    expect((await run()).code).toBe(expected);
    expect(fetch).toHaveBeenCalledTimes(3);
  });

  it('still reaches an untried key after retries on the first', async () => {
    vi.stubEnv('OPENROUTER_API_KEY_3', '');
    const { keys } = stub(status(500), status(429), ok());
    expect((await run()).value).toBe('{"a":1}');
    expect(keys).toEqual(['k1', 'k1', 'k2']);
  });

  it('goes back to a busy key when the other one is revoked', async () => {
    vi.stubEnv('OPENROUTER_API_KEY_3', '');
    const { keys } = stub(status(429), status(401), ok());
    expect((await run()).value).toBe('{"a":1}');
    expect(keys).toEqual(['k1', 'k2', 'k1']);
  });

  it('reports the busy key, not the revoked one', async () => {
    vi.stubEnv('OPENROUTER_API_KEY_3', '');
    stub(status(429), status(401), status(429));
    expect((await run()).code).toBe('provider_rate_limited');
  });

  it('does not retry a single rejected key', async () => {
    vi.stubEnv('OPENROUTER_API_KEY_2', '');
    vi.stubEnv('OPENROUTER_API_KEY_3', '  ');
    const { fetch } = stub(status(401));
    expect((await run()).code).toBe('not_configured');
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it.each([400, 404, 422])('does not retry %i', async (code) => {
    const { fetch } = stub(status(code));
    expect((await run()).code).toBe('internal');
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('recovers from a 500 and from a network error', async () => {
    stub(status(503), new TypeError('ECONNRESET'), ok());
    expect((await run()).value).toBe('{"a":1}');
  });

  it('reports a timeout without retrying', async () => {
    const { fetch } = stub(new DOMException('slow', 'TimeoutError'));
    expect((await run()).code).toBe('provider_timeout');
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('treats an unreadable 200 as unavailable', async () => {
    stub(new Response('<html>', { status: 200 }));
    expect((await run()).code).toBe('provider_unavailable');
  });

  it('reports not_configured with no keys, without calling out', async () => {
    for (const n of [1, 2, 3]) vi.stubEnv(`OPENROUTER_API_KEY_${n}`, '');
    const { fetch } = stub(ok());
    expect((await run()).code).toBe('not_configured');
    expect(fetch).not.toHaveBeenCalled();
  });

  it('does not start work when the deadline is nearly spent', async () => {
    const { fetch } = stub(ok());
    await expect(
      openRouterProvider({ ...request(), deadline: Date.now() + 1_000 }),
    ).rejects.toMatchObject({ code: 'provider_unavailable' });
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each([
    [{ error: { code: 429 } }, 'provider_rate_limited'],
    [{ error: {} }, 'provider_unavailable'],
    [{ choices: [{ error: { code: 502 } }] }, 'provider_unavailable'],
    [{ error: { code: 200 } }, 'provider_unavailable'],
    [{ choices: [{ message: { refusal: 'no' } }] }, 'provider_refused'],
    [{ choices: [{ finish_reason: 'content_filter' }] }, 'provider_refused'],
    [{ choices: [{ finish_reason: 'length', message: { content: '{' } }] }, 'truncated_output'],
    [{ choices: [{ message: { content: '  ' } }] }, 'invalid_output'],
    [{ choices: [{ message: { content: null } }] }, 'invalid_output'],
    [{ choices: [] }, 'invalid_output'],
    [{}, 'invalid_output'],
  ])('reads %j as %s', (body, code) => {
    expect(() => readCompletion(body)).toThrow(expect.objectContaining({ code }));
  });

  it('prefers the tier model, then the general one, then the default', () => {
    expect(modelFor('opponent')).toBe('openrouter/free');
    vi.stubEnv('OPENROUTER_MODEL', 'general');
    expect(modelFor('evaluator')).toBe('general');
    vi.stubEnv('OPENROUTER_MODEL_EVALUATOR', 'judge');
    expect(modelFor('evaluator')).toBe('judge');
    expect(modelFor('analysis')).toBe('general');
  });
});
