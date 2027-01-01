import { describe, expect, it, vi } from 'vitest';
import { LIMITS } from '../../domain/limits.js';
import { createDebateHandler } from '../../server/endpoints/debate.js';
import { createRewriteHandler } from '../../server/endpoints/analysis.js';
import { ApiError } from '../../server/errors.js';
import type { CompletionRequest, Provider } from '../../server/provider.js';
import { InMemoryRateLimiter } from '../../server/rateLimit.js';

const SECRET = 'USER-SECRET-9f3a';
const KEY = 'sk-or-very-secret';

const body = {
  topic: 'Justice',
  objective: 'tighten',
  original: `${SECRET} original`,
  revision: `${SECRET} revision`,
};
const good = JSON.stringify({ objectiveMet: 'yes', explanation: 'Tighter.' });
const open = { check: () => ({ allowed: true, retryAfterSeconds: 0 }) };
const provider = (...replies: Array<string | Error>) => {
  const fn = vi.fn<Provider>(async () => {
    const next = replies.length > 1 ? replies.shift()! : replies[0]!;
    if (next instanceof Error) throw next;
    return next;
  });
  return fn;
};
const request = (init: RequestInit & { headers?: Record<string, string> } = {}) =>
  new Request('http://echoes.test/api/rewrite', {
    method: 'POST',
    body: JSON.stringify(body),
    ...init,
    headers: { 'content-type': 'application/json', host: 'echoes.test', ...init.headers },
  });
const call = (req = request(), p: Provider = provider(good)) =>
  createRewriteHandler({ provider: p, limiter: open })(req);
const codeOf = async (r: Response) => ((await r.json()) as { error: { code: string } }).error.code;

describe('endpoint pipeline', () => {
  it('answers 405, 415 and 400 without calling the model', async () => {
    const p = provider(good);
    expect((await call(request({ method: 'GET', body: null }), p)).status).toBe(405);
    expect((await call(request({ headers: { 'content-type': 'text/plain' } }), p)).status).toBe(
      415,
    );
    expect((await call(request({ body: '{oops' }), p)).status).toBe(400);
    expect((await call(request({ body: 'null' }), p)).status).toBe(400);
    expect((await call(request({ body: '[1]' }), p)).status).toBe(400);
    expect(p).not.toHaveBeenCalled();
  });

  it('answers 413 for a declared and for an actual oversize body', async () => {
    const declared = request({ headers: { 'content-length': String(LIMITS.bodyBytes + 1) } });
    expect((await call(declared)).status).toBe(413);
    const actual = request({ body: JSON.stringify({ pad: 'é'.repeat(LIMITS.bodyBytes / 2) }) });
    expect((await call(actual)).status).toBe(413);
  });

  it('answers 429 with Retry-After once the limit is spent', async () => {
    let now = 0;
    const handler = createRewriteHandler({
      provider: provider(good),
      limiter: new InMemoryRateLimiter(1, 60_000, 10, () => now),
    });
    const from = (ip: string) => request({ headers: { 'x-real-ip': ip } });
    expect((await handler(from('1.1.1.1'))).status).toBe(200);
    now = 15_000;
    const blocked = await handler(from('1.1.1.1'));
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get('Retry-After')).toBe('45');
    expect((await handler(from('2.2.2.2'))).status).toBe(200);
    now = 60_000;
    expect((await handler(from('1.1.1.1'))).status).toBe(200);
  });

  it('rejects other origins and accepts its own', async () => {
    const p = provider(good);
    for (const origin of ['https://evil.example', 'null', 'http://echoes.test.evil.example']) {
      expect((await call(request({ headers: { origin } }), p)).status).toBe(400);
    }
    expect(p).not.toHaveBeenCalled();
    expect((await call(request({ headers: { origin: 'http://echoes.test' } }), p)).status).toBe(
      200,
    );
  });

  it('echoes a valid request id and replaces an invalid one', async () => {
    const kept = await call(request({ headers: { 'x-request-id': 'abcdefgh-1234' } }));
    expect(kept.headers.get('X-Request-Id')).toBe('abcdefgh-1234');
    for (const bad of ['short', 'has space in it', 'x'.repeat(65)]) {
      const r = await call(request({ headers: { 'x-request-id': bad } }));
      expect(r.headers.get('X-Request-Id')).not.toBe(bad);
      expect(r.headers.get('X-Request-Id')).toMatch(/^[0-9a-f-]{36}$/);
    }
  });

  it('retries malformed output once, then reports invalid_output', async () => {
    const recovers = provider('not json', good);
    expect((await call(request(), recovers)).status).toBe(200);
    expect(recovers).toHaveBeenCalledTimes(2);
    const never = provider('not json');
    const failed = await call(request(), never);
    expect(failed.status).toBe(502);
    expect(await codeOf(failed)).toBe('invalid_output');
    expect(never).toHaveBeenCalledTimes(2);
  });

  it('retries truncated output once but not other provider errors', async () => {
    const cut = provider(new ApiError('truncated_output'), good);
    expect((await call(request(), cut)).status).toBe(200);
    for (const code of ['provider_timeout', 'provider_refused', 'not_configured'] as const) {
      const p = provider(new ApiError(code, `detail ${KEY}`));
      const r = await call(request(), p);
      const text = await r.text();
      expect(text).toContain(code);
      expect(text).not.toContain(KEY);
      expect(p).toHaveBeenCalledTimes(1);
    }
  });

  it('turns unexpected errors into a bare 500', async () => {
    const r = await call(request(), provider(new Error(`boom ${KEY} ${SECRET}`)));
    const text = await r.text();
    expect(r.status).toBe(500);
    expect(text).not.toMatch(/boom|USER-SECRET|sk-or|at .+\.ts/);
  });

  it('never writes user text, model text or keys to the logs', async () => {
    vi.stubEnv('NODE_ENV', 'development');
    const spies = (['log', 'info', 'warn', 'error', 'debug'] as const).map((m) =>
      vi.spyOn(console, m).mockImplementation(() => {}),
    );
    await call();
    await call(request(), provider(`${SECRET} not json`));
    await call(request(), provider(JSON.stringify({ objectiveMet: SECRET })));
    await call(request(), provider(new Error(`${SECRET} ${KEY}`)));
    await call(request({ body: JSON.stringify({ ...body, [SECRET]: 1 }) }));
    await call(request({ body: `{"original": ${SECRET}` }));
    const written = JSON.stringify(spies.flatMap((s) => s.mock.calls));
    expect(written).toContain('request_ok');
    expect(written).not.toContain(SECRET);
    expect(written).not.toContain(KEY);
  });

  it('uses the mock only when asked and never on Vercel', async () => {
    vi.stubEnv('ECHOES_MOCK_AI', '1');
    vi.stubEnv('VERCEL_ENV', '');
    const p = provider(good);
    expect(await (await call(request(), p)).text()).toContain('[Mock reply');
    expect(p).not.toHaveBeenCalled();
    vi.stubEnv('VERCEL_ENV', 'production');
    expect(await (await call(request(), p)).text()).not.toContain('[Mock reply');
    expect(p).toHaveBeenCalledTimes(1);
  });
});

describe('debate endpoint', () => {
  const turn = {
    sessionId: 's1',
    thinkerId: 'socrates',
    topic: 'Justice',
    format: 'free',
    difficulty: 'standard',
    stageId: 'open',
    sidesSwapped: false,
    intent: 'argue',
    history: [
      { role: 'user', content: 'Earlier claim.' },
      { role: 'assistant', content: 'Earlier reply.' },
    ],
    omittedMessages: 0,
    latestUserMessage: 'LATEST-MARKER justice is fairness.',
  };
  const send = async (reply: object, patch: object = {}) => {
    let seen: CompletionRequest | undefined;
    const handler = createDebateHandler({
      limiter: open,
      provider: async (r) => {
        seen = r;
        return JSON.stringify(reply);
      },
    });
    const response = await handler(
      new Request('http://echoes.test/api/debate', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...turn, ...patch }),
      }),
    );
    return { response, seen, data: (await response.json()) as Record<string, unknown> };
  };

  it('sends the latest message exactly once, last', async () => {
    const { seen } = await send({ message: 'ok' });
    const messages = seen!.messages;
    expect(JSON.stringify(messages).split('LATEST-MARKER')).toHaveLength(2);
    expect(messages.at(-1)).toEqual({ role: 'user', content: turn.latestUserMessage });
    expect(messages.map((m) => m.role)).toEqual(['system', 'user', 'assistant', 'user']);
  });

  it('downgrades unsupported documented claims and drops invented sources', async () => {
    const { data } = await send({
      message: 'ok',
      speaker: 'moderator',
      sources: [
        { id: 'fake', title: 'Fake', sourceType: 'primary', verificationStatus: 'verified' },
      ],
      claims: [{ text: 'He said so.', basis: 'documented', sourceIds: ['fake', 'fake'] }],
    });
    expect(data.claims).toEqual([{ text: 'He said so.', basis: 'interpretation', sourceIds: [] }]);
    expect(data.sources).toEqual([]);
    expect(data.speaker).toBe('opponent');
  });

  it('labels a synthesis as the moderator whatever the model says', async () => {
    const { data } = await send({ message: 'ok', speaker: 'opponent' }, { intent: 'synthesis' });
    expect(data.speaker).toBe('moderator');
  });

  it('refuses more text in total than the limit', async () => {
    const history = Array.from({ length: 22 }, (_, i) => ({
      role: i % 2 ? 'assistant' : 'user',
      content: 'x'.repeat(4_000),
    }));
    expect((await send({ message: 'ok' }, { history })).response.status).toBe(413);
  });
});
