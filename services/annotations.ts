import { LIMITS } from '../domain/limits.js';
import type { RevisionFeedback, RevisionObjective } from '../domain/analysis.js';
import type { ArgumentRevision, DebateSession } from '../domain/session.js';
import { updateSession } from './sessions.js';

/** Private notes and rewrites. Neither ever changes the transcript. */

const cleanNote = (note: string) => note.trim().slice(0, LIMITS.noteChars);

export function addNote(sessionId: string, messageId: string, note: string): void {
  const text = cleanNote(note);
  if (!text) return;
  const now = Date.now();
  updateSession(sessionId, (s) => ({
    ...s,
    annotations: [
      ...s.annotations,
      { id: crypto.randomUUID(), messageId, note: text, createdAt: now, updatedAt: now },
    ],
  }));
}

export function editNote(sessionId: string, noteId: string, note: string): void {
  const text = cleanNote(note);
  if (!text) return;
  updateSession(sessionId, (s) => ({
    ...s,
    annotations: s.annotations.map((a) =>
      a.id === noteId ? { ...a, note: text, updatedAt: Date.now() } : a,
    ),
  }));
}

export function deleteNote(sessionId: string, noteId: string): void {
  updateSession(sessionId, (s) => ({
    ...s,
    annotations: s.annotations.filter((a) => a.id !== noteId),
  }));
}

/**
 * Stores an attempt before feedback is asked for, so a failed request loses
 * nothing. Asking again about the same words reuses the stored attempt.
 */
export function saveAttempt(
  session: Pick<DebateSession, 'id' | 'revisions'>,
  attempt: { messageId: string; objective: RevisionObjective; text: string },
): string {
  const same = session.revisions.find(
    (r) =>
      r.messageId === attempt.messageId &&
      r.objective === attempt.objective &&
      r.text === attempt.text,
  );
  if (same) return same.id;
  const revision: ArgumentRevision = {
    id: crypto.randomUUID(),
    createdAt: Date.now(),
    ...attempt,
  };
  updateSession(session.id, (s) => ({ ...s, revisions: [...s.revisions, revision] }));
  return revision.id;
}

export function setFeedback(
  sessionId: string,
  revisionId: string,
  feedback: RevisionFeedback,
): void {
  updateSession(sessionId, (s) => ({
    ...s,
    revisions: s.revisions.map((r) => (r.id === revisionId ? { ...r, feedback } : r)),
  }));
}
