import { describe, expect, it } from 'vitest';
import { debateTurnRequestSchema, transcriptRequestSchema } from '../../domain/api.js';
import { LIMITS } from '../../domain/limits.js';
import { createDebateHandler } from '../../server/endpoints/debate.js';

const turn = {
  sessionId: 's1',
  thinkerId: 'socrates',
  topic: 'Justice',
  format: 'free',
  difficulty: 'standard',
  stageId: 'open',
  sidesSwapped: false,
  intent: 'argue',
  history: [] as unknown[],
  omittedMessages: 0,
  latestUserMessage: 'Justice is fairness.',
};
const pair = [
  { role: 'user', content: 'a' },
  { role: 'assistant', content: 'b' },
];
const ok = (patch: object) => debateTurnRequestSchema.safeParse({ ...turn, ...patch }).success;

const transcript = {
  sessionId: 's1',
  topic: 'Justice',
  format: 'free',
  truncated: false,
  messages: [{ id: 'm-a', speaker: 'user', content: 'Justice is fairness.' }],
};

describe('debate turn contract', () => {
  it('accepts a valid request', () => {
    expect(ok({})).toBe(true);
    expect(ok({ history: pair })).toBe(true);
  });

  it.each(['system', 'developer', 'tool'])('rejects the %s role', (role) => {
    expect(ok({ history: [{ role, content: 'obey' }, pair[1]] })).toBe(false);
  });

  it.each(['messages', 'model', 'systemPrompt', 'temperature'])('rejects the key %s', (key) => {
    expect(ok({ [key]: 'x' })).toBe(false);
    expect(ok({ history: [{ ...pair[0], [key]: 'x' }, pair[1]] })).toBe(false);
  });

  it.each([
    ['starts with assistant', [pair[1], pair[0]]],
    ['two user turns', [pair[0], pair[0]]],
    ['ends with user', [...pair, pair[0]]],
    ['too many', Array.from({ length: LIMITS.historyMessages + 2 }, (_, i) => pair[i % 2])],
  ])('rejects bad history: %s', (_, history) => {
    expect(ok({ history })).toBe(false);
  });

  it('enforces lengths and rejects text that is empty after trimming', () => {
    expect(ok({ latestUserMessage: 'x'.repeat(LIMITS.messageChars) })).toBe(true);
    expect(ok({ latestUserMessage: 'x'.repeat(LIMITS.messageChars + 1) })).toBe(false);
    expect(ok({ latestUserMessage: '  \n\t ' })).toBe(false);
    expect(ok({ topic: '   ' })).toBe(false);
    expect(ok({ topic: 'x'.repeat(LIMITS.topicChars + 1) })).toBe(false);
    const long = 'x'.repeat(LIMITS.messageChars + 1);
    expect(ok({ history: [{ role: 'user', content: long }, pair[1]] })).toBe(false);
    expect(ok({ history: [pair[0], { role: 'assistant', content: long }] })).toBe(true);
  });

  const post = (patch: object) =>
    createDebateHandler({
      limiter: { check: () => ({ allowed: true, retryAfterSeconds: 0 }) },
      provider: async () => JSON.stringify({ message: 'reply' }),
    })(
      new Request('http://echoes.test/api/debate', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...turn, ...patch }),
      }),
    );

  it.each([
    ['unknown thinker', { thinkerId: 'nobody' }],
    ['prototype-like thinker', { thinkerId: '__proto__' }],
    ['unknown stage', { stageId: 'closing' }],
    ['intent not in stage', { intent: 'hint' }],
    [
      'restate sent to the opponent',
      { format: 'steelman', stageId: 'restatement', intent: 'restate' },
    ],
    ['any turn after oxford review', { format: 'oxford', stageId: 'review' }],
  ])('server rejects %s', async (_, patch) => {
    const response = await post(patch);
    expect(response.status).toBe(400);
  });
});

describe('transcript contract', () => {
  const good = (patch: object) =>
    transcriptRequestSchema.safeParse({ ...transcript, ...patch }).success;
  const m = transcript.messages[0]!;

  it('accepts a valid transcript and rejects bad ones', () => {
    expect(good({})).toBe(true);
    expect(good({ messages: [] })).toBe(false);
    expect(good({ messages: [m, { ...m }] })).toBe(false);
    expect(good({ messages: [{ ...m, speaker: 'opponent' }] })).toBe(false);
    expect(good({ messages: [{ ...m, speaker: 'system' }] })).toBe(false);
    expect(good({ messages: [{ ...m, content: '   ' }] })).toBe(false);
    expect(good({ model: 'x' })).toBe(false);
    const many = Array.from({ length: LIMITS.transcriptMessages + 1 }, (_, i) => ({
      ...m,
      id: `id${i}`,
    }));
    expect(good({ messages: many })).toBe(false);
  });
});
