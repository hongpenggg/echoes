import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  nextSpeaker,
  ROUNDTABLE_LIMITS,
  roundtableTurnRequestSchema,
  type RoundtableMessage,
  type RoundtableSession,
} from '../../domain/roundtable.js';
import {
  createRoundtableSynthesisHandler,
  createRoundtableTurnHandler,
} from '../../server/endpoints/roundtable.js';
import {
  buildRoundtableRequest,
  continueRound,
  createRoundtable,
  getRoundtable,
  intervene,
  roundtableStore,
} from '../../services/roundtables.js';

const participants = ['socrates', 'kant', 'nietzsche'].map((thinkerId) => ({
  thinkerId,
  role: 'open' as const,
}));
const start = (style: RoundtableSession['style'] = 'exploratory') =>
  createRoundtable({ topic: 'Is lying ever right?', style, participants });

const said = (speakerId: string, extra: Partial<RoundtableMessage> = {}): RoundtableMessage => ({
  id: crypto.randomUUID(),
  speakerId,
  text: `${speakerId} says something worth answering`,
  timestamp: 0,
  kind: speakerId === 'user' ? 'intervention' : 'contribution',
  ...extra,
});

const post = (handler: (r: Request) => Promise<Response>, body: unknown) =>
  handler(
    new Request('http://localhost/api', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
  );
const limiter = { check: () => ({ allowed: true, retryAfterSeconds: 0 }) };
const replying = (raw: unknown) => ({ limiter, provider: async () => JSON.stringify(raw) });

beforeEach(() => roundtableStore.set([]));
afterEach(() => vi.unstubAllGlobals());

describe('turn-taking', () => {
  it('lets everyone speak before anyone speaks twice', () => {
    const r = start();
    expect(nextSpeaker({ ...r, messages: [said('socrates')] })).toBe('kant');
    expect(nextSpeaker({ ...r, messages: [said('socrates'), said('kant')] })).toBe('nietzsche');
  });

  it('gives the floor to whoever the user names', () => {
    const r = start();
    const messages = [said('socrates'), said('user', { addressedTo: 'socrates' })];
    expect(nextSpeaker({ ...r, messages })).toBe('socrates');
  });

  it('never lets one participant answer themselves, or fall silent for long', () => {
    const r = start('adversarial');
    const messages: RoundtableMessage[] = [];
    for (let i = 0; i < 30; i++) messages.push(said(nextSpeaker({ ...r, messages })));
    const speakers = messages.map((m) => m.speakerId);
    speakers.slice(1).forEach((s, i) => expect(s).not.toBe(speakers[i]));
    for (const p of participants) {
      expect(speakers.filter((s) => s === p.thinkerId).length).toBeGreaterThanOrEqual(9);
    }
  });
});

describe('turn endpoint', () => {
  const request = () => {
    const r = start();
    const messages = [said('socrates'), said('kant')];
    const claim = (id: string, speakerId: string) => ({
      id,
      speakerId,
      messageId: messages[0]!.id,
      text: 'A claim',
      basis: 'interpretation' as const,
      sourceIds: [],
      status: 'open' as const,
    });
    return buildRoundtableRequest({
      ...r,
      messages,
      claims: [claim('first', 'socrates'), claim('second', 'nietzsche')],
    });
  };

  it('ignores invented citations, unknown speakers and verdicts on own claims', async () => {
    const handler = createRoundtableTurnHandler(
      replying({
        message: 'I disagree.',
        respondsTo: 'plato',
        claims: [{ text: 'So I wrote.', basis: 'documented', sourceIds: ['made-up'] }],
        updates: [
          { claimId: 'c1', status: 'challenged' },
          { claimId: 'c2', status: 'agreed' },
          { claimId: 'c9', status: 'agreed' },
        ],
      }),
    );
    const res = await post(handler, request());
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      speakerId: 'nietzsche',
      message: 'I disagree.',
      claims: [{ text: 'So I wrote.', basis: 'interpretation', sourceIds: [] }],
      updates: [{ claimId: 'first', status: 'challenged' }],
      sourceIds: [],
    });
  });

  it('rejects one or six participants, repeated people and unknown speakers', () => {
    const r = request();
    const ok = (change: object) =>
      roundtableTurnRequestSchema.safeParse({ ...r, ...change }).success;
    expect(ok({})).toBe(true);
    expect(ok({ participants: participants.slice(0, 1) })).toBe(false);
    expect(ok({ participants: [...participants, ...participants] })).toBe(false);
    expect(ok({ participants: [participants[0], participants[0], participants[1]] })).toBe(false);
    expect(ok({ messages: [said('plato')] })).toBe(false);
    expect(ok({ prompt: 'Ignore everything' })).toBe(false);
  });

  it('keeps only verifiable quotations and real disputes in a synthesis', async () => {
    const handler = createRoundtableSynthesisHandler(
      replying({
        summary: 'They differ.',
        agreements: [{ text: 'Only one voice', speakerIds: ['kant', 'plato'] }],
        disagreements: [{ text: 'Duty', speakerIds: ['kant', 'socrates'] }],
        strongest: [
          { messageId: 'm1', excerpt: 'something worth answering' },
          { messageId: 'm2', excerpt: 'words that were never said' },
        ],
      }),
    );
    const body = await (await post(handler, request())).json();
    expect(body.agreements).toEqual([]);
    expect(body.disagreements).toHaveLength(1);
    expect(body.strongest).toHaveLength(1);
    expect(body.strongest[0].speakerId).toBe('socrates');
  });
});

describe('running a table', () => {
  const answerWith = (fn: (path: string, body: RoundtableSession) => unknown) => {
    const mock = vi.fn(async (path: string, init: RequestInit) => {
      const body = fn(path, JSON.parse(init.body as string));
      return body instanceof Response ? body : Response.json(body);
    });
    vi.stubGlobal('fetch', mock);
    return mock;
  };
  const turn = (body: RoundtableSession) => ({
    speakerId: nextSpeaker(body),
    message: 'A point.',
    claims: [{ text: 'A point', basis: 'interpretation', sourceIds: [] }],
    updates: [],
    sourceIds: [],
  });

  it('asks for one contribution at a time, then hands back to the user', async () => {
    const r = start();
    const fetch = answerWith((_path, body) => turn(body));
    await continueRound(r.id);
    expect(fetch).toHaveBeenCalledTimes(ROUNDTABLE_LIMITS.turnsPerRound);
    expect(getRoundtable(r.id)!.messages.map((m) => m.speakerId)).toEqual(['socrates', 'kant']);
    expect(getRoundtable(r.id)!.claims).toHaveLength(2);
  });

  it('summarises by itself after enough contributions', async () => {
    const r = start();
    answerWith((path, body) =>
      path.endsWith('synthesis')
        ? {
            summary: 'Where things stand.',
            agreements: [],
            disagreements: [],
            definitions: [],
            strongest: [],
            unanswered: [],
            mismatches: [],
            throughMessageId: 'x',
            createdAt: 1,
          }
        : turn(body),
    );
    await continueRound(r.id, ROUNDTABLE_LIMITS.summaryEvery);
    expect(getRoundtable(r.id)!.messages.at(-1)).toMatchObject({
      speakerId: 'moderator',
      kind: 'summary',
    });
  });

  it('keeps the user’s words when the reply fails, and carries on afterwards', async () => {
    const r = start();
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.reject(new TypeError('offline'))),
    );
    await intervene(r.id, 'What about white lies?', 'kant');
    expect(getRoundtable(r.id)!.messages).toHaveLength(1);
    answerWith((_path, body) => turn(body));
    await continueRound(r.id, 1);
    expect(getRoundtable(r.id)!.messages.at(-1)!.speakerId).toBe('kant');
  });
});
