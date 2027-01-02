import { getStage } from '../../domain/formats.js';
import type { DebateMessage, DebateSession } from '../../domain/session.js';
import { flagLabel } from '../debate/Message.js';

export const FILTERS = [
  { id: 'all', label: 'All turns' },
  { id: 'yours', label: 'Yours' },
  { id: 'theirs', label: 'Theirs' },
  { id: 'notes', label: 'With your notes' },
] as const;
export type TurnFilter = (typeof FILTERS)[number]['id'];

export function filterTurns(
  session: Pick<DebateSession, 'messages' | 'annotations'>,
  filter: TurnFilter,
): DebateMessage[] {
  const noted = new Set(session.annotations.map((a) => a.messageId));
  return session.messages.filter((m) => {
    if (filter === 'yours') return m.role === 'user';
    if (filter === 'theirs') return m.role === 'opponent';
    if (filter === 'notes') return noted.has(m.id);
    return true;
  });
}

/** Something recorded about a turn that is worth going back to. */
export interface Mark {
  id: string;
  messageId: string;
  label: string;
  /** The reason, in the reviewer's words. Absent for stage changes. */
  detail?: string;
  improvement?: string;
  excerpt?: string;
}

type MarkSource = Pick<DebateSession, 'messages' | 'format' | 'evaluation' | 'analysis'>;

function stageMarks({ messages, format }: MarkSource): Mark[] {
  if (new Set(messages.flatMap((m) => m.stageId ?? [])).size < 2) return [];
  let last: string | undefined;
  return messages.flatMap((m) => {
    if (!m.stageId || m.stageId === last) return [];
    last = m.stageId;
    const stage = getStage(format, m.stageId);
    if (!stage) return [];
    return [{ id: `stage-${m.id}`, messageId: m.id, label: `Start of: ${stage.label}` }];
  });
}

/** Only what is actually stored: nothing is inferred from the wording of a turn. */
export function marksFor(session: MarkSource): Mark[] {
  const { evaluation, analysis, messages } = session;
  const known = new Set(messages.map((m) => m.id));
  const findings = evaluation
    ? ([
        ['strongest', 'Your strongest argument', evaluation.strongest],
        ['weakest', 'Your least supported argument', evaluation.weakest],
        ['engagement', 'Your best reply', evaluation.bestEngagement],
        ['unanswered', 'Objection left unanswered', evaluation.unansweredObjection],
        ...evaluation.concessions.map(
          (c, i) => [`concession-${i}`, 'You gave ground or changed your mind', c] as const,
        ),
      ] as const)
    : [];

  const fromReview = findings.flatMap(([id, label, finding]) => {
    const ref = finding?.evidence.find((e) => known.has(e.messageId));
    if (!finding || !ref) return [];
    return [{ id, label, messageId: ref.messageId, detail: finding.text, excerpt: ref.excerpt }];
  });

  const flagged = (analysis?.flags ?? [])
    .filter((f) => f.userVerdict !== 'not_applicable' && known.has(f.evidence.messageId))
    .map((f) => ({
      id: `flag-${f.id}`,
      label: flagLabel(f),
      messageId: f.evidence.messageId,
      detail: f.explanation,
      improvement: f.improvement,
      excerpt: f.evidence.excerpt,
    }));

  const order = new Map(messages.map((m, i) => [m.id, i]));
  return [...stageMarks(session), ...fromReview, ...flagged].sort(
    (a, b) => order.get(a.messageId)! - order.get(b.messageId)!,
  );
}

/** The turn to show after moving by `step` within the filtered list. */
export function stepFrom(
  all: readonly DebateMessage[],
  visible: readonly DebateMessage[],
  currentId: string,
  step: 1 | -1,
): string | undefined {
  const at = all.findIndex((m) => m.id === currentId);
  const index = (m: DebateMessage) => all.indexOf(m);
  return (step === 1 ? visible.find((m) => index(m) > at) : visible.findLast((m) => index(m) < at))
    ?.id;
}

/** True when a key press belongs to a field or another widget, not to the replay. */
export function ownsArrowKeys(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    target.closest(
      'input, textarea, select, [contenteditable="true"], dialog, [role="tablist"]',
    ) !== null
  );
}
