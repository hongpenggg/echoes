import { describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import type { DebateFormatId } from '../../domain/formats.js';
import {
  canEvaluate,
  endDebate,
  reopenDebate,
  retryReply,
  sendMessage,
  useTurnStatus,
  withdrawPending,
} from '../../services/debate/orchestrator.js';
import {
  createSession,
  deleteSession,
  draftStore,
  getSession,
  sessionStore,
  setDraft,
} from '../../services/sessions.js';

const start = (format: DebateFormatId = 'free') =>
  createSession({ thinkerId: 'socrates', topic: 'Justice', format, difficulty: 'standard' });
const reply = (extra: object = {}) =>
  new Response(
    JSON.stringify({
      message: 'A reply.',
      speaker: 'opponent',
      claims: [],
      sources: [],
      unverifiedReferences: [],
      ...extra,
    }),
  );
const fails = () => new Response('nope', { status: 502 });
const stub = (...replies: Array<() => Response | Promise<Response>>) => {
  const fetch = vi.fn(async (_url: string, _init: RequestInit) =>
    (replies.length > 1 ? replies.shift()! : replies[0]!)(),
  );
  vi.stubGlobal('fetch', fetch);
  return fetch;
};
const deferred = () => {
  let resolve!: (r: Response) => void;
  const promise = new Promise<Response>((r) => (resolve = r));
  return { resolve, respond: () => promise };
};
const texts = (id: string) => getSession(id)!.messages.map((m) => m.text);
const status = (id: string) => renderHook(() => useTurnStatus(id)).result.current;

describe('orchestrator', () => {
  it('keeps a failed message and sends it once on retry', async () => {
    const s = start('oxford');
    const fetch = stub(fails, reply);
    await sendMessage(s.id, 'My case.');
    expect(texts(s.id)).toEqual(['My case.']);
    expect(getSession(s.id)!.progress.stageId).toBe('opening');
    expect(status(s.id)).toMatchObject({ state: 'failed' });
    await retryReply(s.id);
    expect(texts(s.id)).toEqual(['My case.', 'A reply.']);
    expect(getSession(s.id)!.progress.stageId).toBe('rebuttal');
    const sent = JSON.parse(fetch.mock.calls[1]![1].body as string) as Record<string, unknown>;
    expect(sent).toMatchObject({ latestUserMessage: 'My case.', history: [] });
    await retryReply(s.id);
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('blocks a double send and a double retry', async () => {
    const s = start();
    const d = deferred();
    const fetch = stub(d.respond);
    const first = sendMessage(s.id, 'one');
    await expect(sendMessage(s.id, 'two')).rejects.toMatchObject({ code: 'invalid_request' });
    await retryReply(s.id);
    d.resolve(reply());
    await first;
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(texts(s.id)).toEqual(['one', 'A reply.']);
  });

  it('refuses empty, oversize and out-of-stage messages and keeps the draft', async () => {
    const s = start('oxford');
    setDraft(s.id, 'draft');
    const fetch = stub(reply);
    await expect(sendMessage(s.id, '   ')).rejects.toThrow();
    await expect(sendMessage(s.id, 'x'.repeat(4_001))).rejects.toThrow();
    await expect(sendMessage(s.id, '', 'hint')).rejects.toThrow();
    expect(fetch).not.toHaveBeenCalled();
    expect(draftStore.get()[s.id]).toBe('draft');
  });

  it('keeps a typed draft when a button intent is sent', async () => {
    const s = start('socratic');
    setDraft(s.id, 'half an answer');
    stub(reply);
    await sendMessage(s.id, 'half an answer', 'hint');
    expect(texts(s.id)[0]).toBe('Can I have a hint?');
    expect(draftStore.get()[s.id]).toBe('half an answer');
    expect(getSession(s.id)!.progress.argumentTurns).toBe(0);
  });

  it('withdrawPending restores the draft, but not for button requests', async () => {
    const a = start('socratic');
    stub(fails);
    await sendMessage(a.id, 'take me back');
    withdrawPending(a.id);
    expect(texts(a.id)).toEqual([]);
    expect(draftStore.get()[a.id]).toBe('take me back');
    expect(status(a.id)).toBeUndefined();
    await sendMessage(a.id, '', 'hint');
    setDraft(a.id, 'typed');
    withdrawPending(a.id);
    expect(draftStore.get()[a.id]).toBe('typed');
  });

  it('cannot withdraw while the reply is on its way', async () => {
    const s = start();
    const d = deferred();
    stub(d.respond);
    const sending = sendMessage(s.id, 'wait');
    withdrawPending(s.id);
    expect(texts(s.id)).toEqual(['wait']);
    d.resolve(reply());
    await sending;
  });

  it.each([
    ['reply', reply],
    ['failure', fails],
  ])('a late %s does not resurrect a deleted debate', async (_, outcome) => {
    const s = start();
    const d = deferred();
    stub(d.respond);
    const sending = sendMessage(s.id, 'gone soon');
    deleteSession(s.id);
    d.resolve(outcome());
    await expect(sending).resolves.toBeUndefined();
    expect(sessionStore.get()).toEqual([]);
    await expect(retryReply(s.id)).rejects.toMatchObject({ code: 'invalid_request' });
  });

  it('ends and reopens', async () => {
    const s = start();
    stub(reply);
    expect(canEvaluate(s)).toBe(false);
    await sendMessage(s.id, 'claim');
    expect(canEvaluate(getSession(s.id)!)).toBe(true);
    endDebate(s.id);
    expect(getSession(s.id)).toMatchObject({ status: 'completed', endedBy: 'user' });
    await expect(sendMessage(s.id, 'more')).rejects.toThrow();
    reopenDebate(s.id);
    expect(getSession(s.id)!.status).toBe('active');
    expect(getSession(s.id)).not.toHaveProperty('completedAt');
    expect(getSession(s.id)).not.toHaveProperty('endedBy');
    await sendMessage(s.id, 'more');
    expect(texts(s.id)).toHaveLength(4);
  });

  it('records that the format ended an oxford debate', async () => {
    const s = start('oxford');
    stub(reply);
    for (const t of ['a', 'b', 'c', 'd']) await sendMessage(s.id, t);
    await expect(sendMessage(s.id, 'e')).rejects.toThrow();
    endDebate(s.id);
    expect(getSession(s.id)!.endedBy).toBe('format');
  });

  it('does not add a reply to a debate that has been ended', async () => {
    const s = start();
    stub(fails, reply);
    await sendMessage(s.id, 'unanswered');
    endDebate(s.id);
    await retryReply(s.id).catch(() => {});
    expect(texts(s.id)).toEqual(['unanswered']);
  });

  it('moves a steelman debate on only after a fair restatement', async () => {
    const s = start('steelman');
    const judge = (verdict: string) => () =>
      new Response(
        JSON.stringify({ verdict, explanation: 'why', captured: [], missing: [], distorted: [] }),
      );
    const fetch = stub(reply, judge('partly_fair'), judge('fair'));
    await sendMessage(s.id, '', 'open');
    await sendMessage(s.id, 'first try', 'restate');
    expect(getSession(s.id)!.progress.stageId).toBe('restatement');
    await sendMessage(s.id, 'second try', 'restate');
    expect(getSession(s.id)!.progress.stageId).toBe('rebuttal');
    const sent = JSON.parse(fetch.mock.calls[2]![1].body as string) as {
      argument: { content: string };
    };
    expect(sent.argument.content).toBe('A reply.');
    expect(getSession(s.id)!.messages.at(-1)!.role).toBe('moderator');
  });
});
