import { describe, expect, it, vi } from 'vitest';
import { debateTurnRequestSchema, transcriptRequestSchema } from '../../domain/api.js';
import { initialProgress, type TurnIntent } from '../../domain/formats.js';
import { LIMITS } from '../../domain/limits.js';
import type { DebateMessage, DebateSession } from '../../domain/session.js';
import { postJson, RequestError } from '../../services/apiClient.js';
import { buildTranscriptRequest, buildTurnRequest } from '../../services/debate/debateClient.js';
import { z } from 'zod';

const msg = (
  i: number,
  role: DebateMessage['role'],
  text = `text ${i}`,
  intent?: TurnIntent,
): DebateMessage => ({ id: `id${i}`, role, text, timestamp: i, ...(intent ? { intent } : {}) });

const session = (messages: DebateMessage[]): DebateSession => ({
  id: 's1',
  createdAt: 0,
  updatedAt: 0,
  status: 'active',
  thinkerId: 'socrates',
  topic: 'Justice',
  format: 'free',
  difficulty: 'standard',
  progress: initialProgress('free'),
  messages,
  annotations: [],
  revisions: [],
});

const conversation = (pairs: number, size = 10, char = 'x') =>
  Array.from({ length: pairs * 2 + 1 }, (_, i) =>
    msg(i, i % 2 ? 'opponent' : 'user', `${i} ${char.repeat(size)}`),
  );
const bytes = (v: unknown) => new TextEncoder().encode(JSON.stringify(v)).length;

describe('buildTurnRequest', () => {
  it('excludes the latest message from history', () => {
    const messages = conversation(2);
    const r = buildTurnRequest(session(messages), messages.at(-1)!);
    expect(r.history).toHaveLength(4);
    expect(r.latestUserMessage).toBe(messages.at(-1)!.text);
    expect(r.history.map((h) => h.content)).not.toContain(r.latestUserMessage);
    expect(r.omittedMessages).toBe(0);
    expect(debateTurnRequestSchema.safeParse(r).success).toBe(true);
  });

  it.each([
    ['message count', 50, 10],
    ['character total', 20, 3_900],
  ])('trims whole pairs by %s and counts what was omitted', (_, pairs, size) => {
    const messages = conversation(pairs, size);
    const r = buildTurnRequest(session(messages), messages.at(-1)!);
    expect(r.history.length % 2).toBe(0);
    expect(r.history.length).toBeLessThanOrEqual(LIMITS.historyMessages);
    expect(r.omittedMessages).toBeGreaterThan(0);
    expect(r.omittedMessages + r.history.length).toBe(pairs * 2);
    expect(r.history[0]!.role).toBe('user');
    expect(r.history.at(-1)!.content).toBe(messages.at(-2)!.text);
    const total = r.history.reduce((n, h) => n + h.content.length, r.latestUserMessage.length);
    expect(total).toBeLessThanOrEqual(LIMITS.totalChars);
    expect(debateTurnRequestSchema.safeParse(r).success).toBe(true);
  });

  it('keeps a long non-Latin debate within the body size the server accepts', () => {
    const messages = conversation(20, 3_500, '义');
    const r = buildTurnRequest(session(messages), messages.at(-1)!);
    expect(bytes(r)).toBeLessThanOrEqual(LIMITS.bodyBytes);
  });
});

describe('buildTranscriptRequest', () => {
  it('leaves requests out and keeps arguments and restatements', () => {
    const messages = [
      msg(0, 'user', 'Present your argument.', 'open'),
      msg(1, 'opponent'),
      msg(2, 'user', 'restated', 'restate'),
      msg(3, 'moderator'),
      msg(4, 'user', 'Can I have a hint?', 'hint'),
      msg(5, 'opponent'),
      msg(6, 'user', 'what?', 'clarify'),
      msg(7, 'opponent'),
      msg(8, 'user', 'summarise', 'synthesis'),
      msg(9, 'moderator'),
      msg(10, 'user', 'argued', 'argue'),
      msg(11, 'opponent'),
    ];
    const r = buildTranscriptRequest(session(messages));
    expect(r.messages.filter((m) => m.speaker === 'user').map((m) => m.id)).toEqual([
      'id2',
      'id10',
    ]);
    expect(r.truncated).toBe(false);
    expect(transcriptRequestSchema.safeParse(r).success).toBe(true);
  });

  it('marks a trimmed transcript', () => {
    const r = buildTranscriptRequest(session(conversation(60)));
    expect(r.messages).toHaveLength(LIMITS.transcriptMessages);
    expect(r.truncated).toBe(true);
  });

  it('still includes a user argument for live analysis after a run of hints', () => {
    const messages = [msg(0, 'user', 'My claim', 'argue'), msg(1, 'opponent')];
    for (let i = 2; i < 18; i += 2) {
      messages.push(msg(i, 'user', 'Can I have a hint?', 'hint'), msg(i + 1, 'opponent'));
    }
    const r = buildTranscriptRequest(session(messages), 8);
    expect(transcriptRequestSchema.safeParse(r).success).toBe(true);
  });

  it('keeps a long non-Latin transcript within the body size the server accepts', () => {
    const r = buildTranscriptRequest(session(conversation(20, 3_500, '义')));
    expect(bytes(r)).toBeLessThanOrEqual(LIMITS.bodyBytes);
  });
});

describe('postJson', () => {
  const schema = z.object({ a: z.number() });
  const respond = (body: string, status = 200) =>
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response(body, { status })),
    );

  it('returns parsed data', async () => {
    respond('{"a":1}');
    await expect(postJson('/x', {}, schema)).resolves.toEqual({ a: 1 });
  });

  it.each([
    [
      '{"error":{"code":"rate_limited","message":"Slow","retryable":true,"requestId":"r"}}',
      429,
      'rate_limited',
    ],
    ['<html>502</html>', 502, 'provider_unavailable'],
    ['<html>', 200, 'invalid_output'],
    ['{"a":"no"}', 200, 'invalid_output'],
  ])('maps %s (%i) to %s', async (body, status, code) => {
    respond(body, status);
    await expect(postJson('/x', {}, schema)).rejects.toMatchObject({ code });
  });

  it('distinguishes a network failure from a cancel', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));
    await expect(postJson('/x', {}, schema)).rejects.toBeInstanceOf(RequestError);
    await expect(postJson('/x', {}, schema)).rejects.toMatchObject({ code: 'network' });
    const c = new AbortController();
    c.abort();
    await expect(postJson('/x', {}, schema, c.signal)).rejects.toMatchObject({ code: 'aborted' });
  });
});
