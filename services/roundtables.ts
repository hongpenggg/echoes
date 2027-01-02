/** Roundtable sessions, and the loop that runs them one contribution at a time. */
import { useSyncExternalStore } from 'react';
import { z } from 'zod';
import { LIMITS } from '../domain/limits.js';
import {
  ROUNDTABLE_LIMITS,
  roundtableSessionSchema,
  roundtableSynthesisSchema,
  roundtableTurnResponseSchema,
  summaryDue,
  type RoundtableMessage,
  type RoundtableSession,
  type RoundtableTurnRequest,
  type RoundtableTurnResponse,
} from '../domain/roundtable.js';
import { postJson, RequestError, toRequestError } from './apiClient.js';
import { createStore, salvageList } from './persistence/store.js';

export const MAX_ROUNDTABLES = 30;

export const roundtableStore = createStore<RoundtableSession[]>({
  key: 'roundtables',
  version: 1,
  schema: z.array(roundtableSessionSchema),
  initial: () => [],
  salvage: salvageList(roundtableSessionSchema),
});

export function createRoundtable(
  input: Pick<RoundtableSession, 'topic' | 'style' | 'learningObjective' | 'participants'>,
): RoundtableSession {
  const now = Date.now();
  const session: RoundtableSession = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
    status: 'active',
    messages: [],
    claims: [],
  };
  roundtableStore.update((all) => {
    const next = [session, ...all];
    if (next.length <= MAX_ROUNDTABLES) return next;
    const oldest = next
      .filter((r) => r.status === 'completed')
      .sort((a, b) => a.updatedAt - b.updatedAt)[0];
    return oldest ? next.filter((r) => r !== oldest) : next;
  });
  return session;
}

export const getRoundtable = (id: string) => roundtableStore.get().find((r) => r.id === id);

function updateRoundtable(id: string, change: (r: RoundtableSession) => RoundtableSession): void {
  roundtableStore.update((all) =>
    all.map((r) => (r.id === id ? { ...change(r), updatedAt: Date.now() } : r)),
  );
}

export const deleteRoundtable = (id: string): void => {
  stopRound(id);
  roundtableStore.update((all) => all.filter((r) => r.id !== id));
};

export const endRoundtable = (id: string): void => {
  stopRound(id);
  updateRoundtable(id, (r) => ({ ...r, status: 'completed', completedAt: Date.now() }));
};

export const reopenRoundtable = (id: string): void =>
  updateRoundtable(id, ({ completedAt: _c, ...r }) => ({ ...r, status: 'active' }));

/* ---------- running ---------- */

export type RoundStatus =
  { state: 'speaking' | 'summarising' } | { state: 'failed'; error: RequestError };

const statuses = new Map<string, RoundStatus>();
const running = new Map<string, AbortController>();
const listeners = new Set<() => void>();

function setStatus(id: string, status: RoundStatus | undefined): void {
  if (status) statuses.set(id, status);
  else statuses.delete(id);
  listeners.forEach((l) => l());
}

export function useRoundStatus(id: string): RoundStatus | undefined {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => statuses.get(id),
  );
}

/** The newest messages that fit the request limits. */
export function buildRoundtableRequest(r: RoundtableSession): RoundtableTurnRequest {
  let start = r.messages.length;
  let chars = 0;
  while (start > 0 && r.messages.length - start < ROUNDTABLE_LIMITS.messages) {
    const size = Math.min(r.messages[start - 1]!.text.length, LIMITS.messageChars);
    if (chars + size > LIMITS.totalChars) break;
    chars += size;
    start--;
  }
  return {
    sessionId: r.id,
    topic: r.topic,
    style: r.style,
    ...(r.learningObjective ? { learningObjective: r.learningObjective } : {}),
    participants: r.participants,
    messages: r.messages
      .slice(start)
      .map(({ id, speakerId, kind, text, addressedTo, respondsTo }) => ({
        id,
        speakerId,
        kind,
        text: text.slice(0, LIMITS.messageChars),
        ...(addressedTo ? { addressedTo } : {}),
        ...(respondsTo ? { respondsTo } : {}),
      })),
    claims: r.claims,
  };
}

/** Adds a contribution and its claims, and updates the claims it touches. */
export function applyTurn(r: RoundtableSession, turn: RoundtableTurnResponse): RoundtableSession {
  const message: RoundtableMessage = {
    id: crypto.randomUUID(),
    speakerId: turn.speakerId,
    text: turn.message,
    timestamp: Date.now(),
    kind: 'contribution',
    claims: turn.claims,
    sourceIds: turn.sourceIds,
    ...(turn.respondsTo ? { respondsTo: turn.respondsTo } : {}),
  };
  const updates = new Map(turn.updates.map((u) => [u.claimId, u.status]));
  const claims = [
    ...r.claims.map((c) => ({ ...c, status: updates.get(c.id) ?? c.status })),
    ...turn.claims.map((c) => ({
      id: crypto.randomUUID(),
      speakerId: turn.speakerId,
      messageId: message.id,
      status: 'open' as const,
      ...c,
    })),
  ];
  return {
    ...r,
    messages: [...r.messages, message],
    claims: claims.slice(-ROUNDTABLE_LIMITS.claims),
  };
}

const speak = (r: RoundtableSession, signal: AbortSignal) =>
  postJson('/api/roundtable-turn', buildRoundtableRequest(r), roundtableTurnResponseSchema, signal);

async function summarise(id: string, signal: AbortSignal): Promise<void> {
  const r = getRoundtable(id);
  const through = r?.messages.at(-1);
  if (!r || !through) return;
  setStatus(id, { state: 'summarising' });
  const synthesis = await postJson(
    '/api/roundtable-synthesis',
    buildRoundtableRequest(r),
    roundtableSynthesisSchema,
    signal,
  );
  const now = Date.now();
  updateRoundtable(id, (current) => ({
    ...current,
    synthesis: { ...synthesis, throughMessageId: through.id, createdAt: now },
    messages: [
      ...current.messages,
      {
        id: crypto.randomUUID(),
        speakerId: 'moderator',
        kind: 'summary',
        text: synthesis.summary,
        timestamp: now,
      },
    ],
  }));
}

/** Runs one job for a table. Failures are kept in `useRoundStatus`, never thrown. */
async function run(id: string, job: (signal: AbortSignal) => Promise<void>): Promise<void> {
  if (running.has(id)) return;
  const controller = new AbortController();
  running.set(id, controller);
  try {
    await job(controller.signal);
    if (running.get(id) === controller) setStatus(id, undefined);
  } catch (e) {
    const error = toRequestError(e);
    if (running.get(id) === controller) {
      setStatus(id, error.code === 'aborted' ? undefined : { state: 'failed', error });
    }
  } finally {
    if (running.get(id) === controller) running.delete(id);
  }
}

/**
 * Generates a few contributions one after another, then hands back to the user.
 * A summary follows when enough has been said. Calling this again after a
 * failure carries on from where it stopped.
 */
export function continueRound(id: string, turns: number = ROUNDTABLE_LIMITS.turnsPerRound) {
  return run(id, async (signal) => {
    for (let i = 0; i < turns; i++) {
      const r = getRoundtable(id);
      if (r?.status !== 'active') return;
      setStatus(id, { state: 'speaking' });
      const turn = await speak(r, signal);
      if (signal.aborted) return;
      updateRoundtable(id, (current) => applyTurn(current, turn));
    }
    const after = getRoundtable(id);
    if (after && summaryDue(after)) await summarise(id, signal);
  });
}

/** Stops waiting for the current contribution, so the user can speak. */
export function stopRound(id: string): void {
  running.get(id)?.abort();
  running.delete(id);
  setStatus(id, undefined);
}

/** The user speaks, and can name who should answer. Interrupts anyone still thinking. */
export function intervene(id: string, text: string, addressedTo?: string): Promise<void> {
  const content = text.trim().slice(0, LIMITS.messageChars);
  if (!content) return Promise.resolve();
  stopRound(id);
  updateRoundtable(id, (r) => ({
    ...r,
    messages: [
      ...r.messages,
      {
        id: crypto.randomUUID(),
        speakerId: 'user',
        kind: 'intervention',
        text: content,
        timestamp: Date.now(),
        ...(addressedTo ? { addressedTo } : {}),
      },
    ],
  }));
  return continueRound(id, addressedTo ? 1 : ROUNDTABLE_LIMITS.turnsPerRound);
}

export const requestSummary = (id: string): Promise<void> =>
  run(id, (signal) => summarise(id, signal));
