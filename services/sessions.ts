import { z } from 'zod';
import { LIMITS } from '../domain/limits.js';
import { initialProgress } from '../domain/formats.js';
import { debateSessionSchema, type DebateSession } from '../domain/session.js';
import { createStore, salvageList } from './persistence/store.js';

/** Oldest finished debates are dropped past this count. Unfinished ones are kept. */
export const MAX_SESSIONS = 60;

export const sessionStore = createStore<DebateSession[]>({
  key: 'sessions',
  version: 1,
  schema: z.array(debateSessionSchema),
  initial: () => [],
  salvage: salvageList(debateSessionSchema),
});

/** Unsent input, keyed by session id. */
export const draftStore = createStore<Record<string, string>>({
  key: 'drafts',
  version: 1,
  schema: z.record(z.string(), z.string()),
  initial: () => ({}),
});

export function applyRetention(sessions: DebateSession[], max = MAX_SESSIONS): DebateSession[] {
  if (sessions.length <= max) return sessions;
  const removable = sessions
    .filter((s) => s.status !== 'active')
    .sort((a, b) => a.updatedAt - b.updatedAt)
    .slice(0, sessions.length - max);
  const ids = new Set(removable.map((s) => s.id));
  return sessions.filter((s) => !ids.has(s.id));
}

export type NewSession = Pick<
  DebateSession,
  | 'thinkerId'
  | 'topic'
  | 'proposition'
  | 'format'
  | 'difficulty'
  | 'learningObjective'
  | 'position'
  | 'customPosition'
>;

export function createSession(input: NewSession): DebateSession {
  const now = Date.now();
  const session: DebateSession = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
    status: 'active',
    progress: initialProgress(input.format),
    messages: [],
    annotations: [],
    revisions: [],
  };
  sessionStore.update((all) => applyRetention([session, ...all]));
  return session;
}

export function getSession(id: string): DebateSession | undefined {
  return sessionStore.get().find((s) => s.id === id);
}

/** Applies a change to the stored session, so late replies never overwrite newer edits. */
export function updateSession(id: string, change: (s: DebateSession) => DebateSession): void {
  sessionStore.update((all) =>
    all.map((s) => (s.id === id ? { ...change(s), updatedAt: Date.now() } : s)),
  );
}

export function renameSession(id: string, title: string): void {
  const trimmed = title.trim().slice(0, LIMITS.titleChars);
  updateSession(id, ({ title: _old, ...s }) => (trimmed ? { ...s, title: trimmed } : s));
}

export function deleteSession(id: string): void {
  sessionStore.update((all) => all.filter((s) => s.id !== id));
  // Also the unsaved notes and rewrites, which are keyed by this debate.
  draftStore.update((all) =>
    Object.fromEntries(
      Object.entries(all).filter(([key]) => key !== id && !key.startsWith(`${id}:`)),
    ),
  );
}

export function setDraft(id: string, text: string): void {
  draftStore.update(({ [id]: _old, ...rest }) => (text ? { ...rest, [id]: text } : rest));
}

export function sessionTitle(s: DebateSession): string {
  return s.title ?? s.proposition ?? s.topic;
}
