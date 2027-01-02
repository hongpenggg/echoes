import { DEBATE_TOPICS } from '../../content/topics.js';
import { LIMITS } from '../../domain/limits.js';
import {
  ROUNDTABLE_LIMITS,
  type Participant,
  type RoundtableSession,
  type RoundtableStyle,
} from '../../domain/roundtable.js';

export interface TableForm {
  topic: string;
  participants: Participant[];
  style: RoundtableStyle;
  objective: string;
}

export type TableErrors = Partial<Record<'topic' | 'participants' | 'objective', string>>;
export const ERROR_ORDER = ['topic', 'participants', 'objective'] as const;

const newParticipant = (thinkerId: string): Participant => ({ thinkerId, role: 'open' });

export function initialTableForm(
  params: URLSearchParams,
  isThinker: (id: string) => boolean,
): TableForm {
  const raw = params.get('topic') ?? '';
  // Links may carry a curated topic's id, or a question in plain words.
  const curated = DEBATE_TOPICS.find((t) => t.id === raw);
  const ids = (params.get('participants') ?? '').split(',').filter(isThinker);
  return {
    topic: (curated?.proposition ?? raw).slice(0, LIMITS.propositionChars),
    participants: [...new Set(ids)].slice(0, ROUNDTABLE_LIMITS.maxParticipants).map(newParticipant),
    style: 'exploratory',
    objective: '',
  };
}

export function toggleParticipant(list: Participant[], thinkerId: string): Participant[] {
  if (list.some((p) => p.thinkerId === thinkerId)) {
    return list.filter((p) => p.thinkerId !== thinkerId);
  }
  return list.length >= ROUNDTABLE_LIMITS.maxParticipants
    ? list
    : [...list, newParticipant(thinkerId)];
}

export function validateTable(form: TableForm): TableErrors {
  const errors: TableErrors = {};
  const topic = form.topic.trim();
  if (!topic) errors.topic = 'Write the question the table should discuss.';
  else if (topic.length > LIMITS.propositionChars) {
    errors.topic = `Shorten the question to ${LIMITS.propositionChars} characters or fewer.`;
  }
  const count = form.participants.length;
  if (count < ROUNDTABLE_LIMITS.minParticipants) {
    errors.participants =
      count === 0 ? 'Choose at least two participants.' : 'Choose one more participant.';
  }
  if (form.objective.trim().length > LIMITS.objectiveChars) {
    errors.objective = `Shorten your goal to ${LIMITS.objectiveChars} characters or fewer.`;
  }
  return errors;
}

/** Only call once `validateTable` returns no errors. Empty fields are left out. */
export function toNewRoundtable(
  form: TableForm,
): Pick<RoundtableSession, 'topic' | 'style' | 'learningObjective' | 'participants'> {
  const objective = form.objective.trim();
  return {
    topic: form.topic.trim(),
    style: form.style,
    ...(objective ? { learningObjective: objective } : {}),
    participants: form.participants.map(({ thinkerId, role, stance }) => ({
      thinkerId,
      role,
      ...(stance?.trim() ? { stance: stance.trim() } : {}),
    })),
  };
}
