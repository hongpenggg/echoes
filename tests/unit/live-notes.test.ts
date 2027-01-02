import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  notesDue,
  refreshLiveNotes,
  sendMessage,
  swapSides,
  updateNotes,
} from '../../services/debate/orchestrator.js';
import { buildTranscriptRequest } from '../../services/debate/debateClient.js';
import { createSession, getSession, updateSession } from '../../services/sessions.js';
import { settingsStore } from '../../services/settings.js';

interface Sent {
  messages: Array<{ id: string; content: string; sidesSwapped?: boolean }>;
}

/** Answers both endpoints. Analysis replies can be held back with `gate`. */
function server() {
  const analyses: Sent[] = [];
  const state = { gate: Promise.resolve() };
  vi.stubGlobal('fetch', async (url: string, init: RequestInit) => {
    if (url.includes('/api/debate')) {
      return new Response(
        JSON.stringify({
          message: 'A reply.',
          speaker: 'opponent',
          claims: [],
          sources: [],
          unverifiedReferences: [],
        }),
      );
    }
    const body = JSON.parse(init.body as string) as Sent;
    analyses.push(body);
    await state.gate;
    return new Response(
      JSON.stringify({
        userClaims: [],
        opponentClaims: [],
        synthesis: '',
        flags: [
          {
            id: `flag-${analyses.length}`,
            pattern: 'causal_leap',
            evidence: { messageId: body.messages[0]!.id, excerpt: 'it rained because I sang' },
            explanation: 'x',
            improvement: 'y',
            certainty: 'low',
          },
        ],
        definitions: [],
        throughMessageId: body.messages.at(-1)!.id,
        createdAt: 1,
      }),
    );
  });
  return { analyses, state };
}

const start = (extra: object = {}) =>
  createSession({
    thinkerId: 'socrates',
    topic: 'Rain',
    format: 'free',
    difficulty: 'standard',
    ...extra,
  });
const live = (on: boolean) => settingsStore.update((s) => ({ ...s, liveFeedback: on }));
const settled = (id: string) => vi.waitFor(() => expect(notesDue(getSession(id)!)).toBe(false));

describe('notes after every reply', () => {
  beforeEach(() => live(true));

  it('are made without the notes panel being open', async () => {
    const { analyses } = server();
    const s = start();
    await sendMessage(s.id, 'I think it rained because I sang.');
    await settled(s.id);
    expect(analyses).toHaveLength(1);
  });

  it('are not made when the setting is off', async () => {
    live(false);
    const { analyses } = server();
    const s = start();
    await sendMessage(s.id, 'I think it rained because I sang.');
    refreshLiveNotes(s.id);
    expect(analyses).toHaveLength(0);
  });

  it('catch up with a reply that came while the last notes were being made', async () => {
    const { analyses, state } = server();
    let open!: () => void;
    state.gate = new Promise<void>((r) => (open = r));
    const s = start();
    await sendMessage(s.id, 'I think it rained because I sang.');
    await sendMessage(s.id, 'It happened twice.');
    expect(analyses).toHaveLength(1);
    open();
    await settled(s.id);
    expect(analyses).toHaveLength(2);
  });

  it('keep what the user said about a note that comes back', async () => {
    server();
    const s = start();
    await sendMessage(s.id, 'I think it rained because I sang.');
    await settled(s.id);
    updateSession(s.id, (x) => ({
      ...x,
      analysis: {
        ...x.analysis!,
        flags: x.analysis!.flags.map((f) => ({ ...f, userVerdict: 'not_applicable' as const })),
      },
    }));
    await updateNotes(s.id);
    const [flag] = getSession(s.id)!.analysis!.flags;
    expect(flag).toMatchObject({ id: 'flag-2', userVerdict: 'not_applicable' });
  });
});

describe('swapping sides', () => {
  it('tells the reviewer which messages argue the other side', async () => {
    live(false);
    server();
    const s = start({ format: 'devils_advocate', position: 'for' });
    await sendMessage(s.id, 'The first case.');
    swapSides(s.id);
    await sendMessage(s.id, 'The opposite case.');
    const sent = buildTranscriptRequest(getSession(s.id)!).messages;
    expect(sent.map((m) => m.sidesSwapped)).toEqual([undefined, undefined, true, undefined]);
  });
});
