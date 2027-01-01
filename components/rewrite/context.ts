import { CRITERIA } from '../../domain/evaluation.js';
import { LIMITS } from '../../domain/limits.js';
import type { DebateSession } from '../../domain/session.js';
import { marksFor, type Mark } from '../replay/model.js';

/** The opposing turn the argument was answering, when there was one. */
export function answering(session: Pick<DebateSession, 'messages'>, messageId: string) {
  const at = session.messages.findIndex((m) => m.id === messageId);
  return session.messages.slice(0, Math.max(at, 0)).findLast((m) => m.role === 'opponent');
}

/** What the review and live notes said about this turn, with their reasons. */
export function coachingFor(session: DebateSession, messageId: string): Mark[] {
  const marks = marksFor(session).filter((m) => m.messageId === messageId && m.detail);
  const criteria = (session.evaluation?.criteria ?? []).flatMap((c) => {
    const ref = c.evidence.find((e) => e.messageId === messageId);
    if (!ref || !c.improvement) return [];
    return [
      {
        id: `criterion-${c.id}`,
        messageId,
        label: CRITERIA.find((x) => x.id === c.id)!.label,
        detail: c.summary,
        improvement: c.improvement,
        excerpt: ref.excerpt,
      },
    ];
  });
  return [...marks, ...criteria];
}

export const rewriteContext = (session: DebateSession, messageId: string) =>
  answering(session, messageId)?.text.slice(0, LIMITS.replyChars);
