import { DEBATE_TOPICS, type DebateTopic } from '../../content/topics.js';
import { FORMATS, type DebateDifficulty, type DebateFormatId } from '../../domain/formats.js';
import { LIMITS } from '../../domain/limits.js';
import { positionLabel, type DebateSession } from '../../domain/session.js';
import type { ThinkerSummary } from '../../domain/thinkers.js';
import type { NewSession } from '../../services/sessions.js';
import { normalise } from '../library/filter.js';

export type Position = NonNullable<DebateSession['position']>;

export interface SetupForm {
  mode: 'curated' | 'custom';
  topicId: string;
  customTopic: string;
  /** null means untouched: a curated topic then supplies its own. */
  proposition: string | null;
  /** An opponent picked by the user, which wins over the suggestion. */
  thinkerId: string;
  format: DebateFormatId;
  difficulty: DebateDifficulty;
  objective: string;
  position: Position | '';
  customPosition: string;
}

export type SetupField = 'topic' | 'proposition' | 'opponent' | 'position' | 'customPosition';
export type SetupErrors = Partial<Record<SetupField, string>>;

/** In page order, so the first error found is the first one on screen. */
export const FIELD_ORDER: readonly SetupField[] = [
  'topic',
  'proposition',
  'opponent',
  'position',
  'customPosition',
];

export function initialForm(
  params: URLSearchParams,
  isThinker: (id: string) => boolean,
): SetupForm {
  const topic = DEBATE_TOPICS.find((t) => t.id === params.get('topic'));
  const thinker = params.get('thinker') ?? '';
  const format = params.get('format') ?? '';
  // A topic in the reader's own words, e.g. linked from a daily challenge.
  const custom = (params.get('custom') ?? '').slice(0, LIMITS.topicChars);
  return {
    mode: custom && !topic ? 'custom' : 'curated',
    topicId: topic?.id ?? '',
    customTopic: topic ? '' : custom,
    proposition: null,
    thinkerId: isThinker(thinker) ? thinker : '',
    format: Object.hasOwn(FORMATS, format) ? (format as DebateFormatId) : 'free',
    difficulty: 'standard',
    objective: '',
    position: '',
    customPosition: '',
  };
}

export function curatedTopic(form: SetupForm): DebateTopic | undefined {
  return form.mode === 'curated' ? DEBATE_TOPICS.find((t) => t.id === form.topicId) : undefined;
}

export const topicText = (form: SetupForm): string =>
  form.mode === 'custom' ? form.customTopic.trim() : (curatedTopic(form)?.title ?? '');

export const propositionText = (form: SetupForm): string =>
  form.proposition ?? curatedTopic(form)?.proposition ?? '';

export const opponentId = (form: SetupForm): string =>
  form.thinkerId || curatedTopic(form)?.thinkerId || '';

export function allowedPositions(format: DebateFormatId): readonly Position[] {
  if (FORMATS[format].position === 'none') return [];
  if (format === 'oxford') return ['for', 'against'];
  if (format === 'devils_advocate') return ['for', 'against', 'custom'];
  return ['for', 'against', 'undecided', 'custom'];
}

/** The chosen position, or '' when the current format does not accept it. */
export const effectivePosition = (form: SetupForm): Position | '' =>
  form.position && allowedPositions(form.format).includes(form.position) ? form.position : '';

export function validate(form: SetupForm): SetupErrors {
  const errors: SetupErrors = {};
  const format = FORMATS[form.format];
  const topic = topicText(form);
  const proposition = propositionText(form).trim();
  const position = effectivePosition(form);

  if (!topic) {
    errors.topic =
      form.mode === 'custom' ? 'Write a topic, or choose one from the list.' : 'Choose a topic.';
  } else if (topic.length > LIMITS.topicChars) {
    errors.topic = `Shorten the topic to ${LIMITS.topicChars} characters or fewer.`;
  }

  if (proposition.length > LIMITS.propositionChars) {
    errors.proposition = `Shorten the proposition to ${LIMITS.propositionChars} characters or fewer.`;
  } else if (!proposition && format.requiresProposition) {
    errors.proposition = `${format.name} needs a proposition: one claim to argue for or against.`;
  } else if (!proposition && (position === 'for' || position === 'against')) {
    errors.proposition = 'Write the claim you are for or against.';
  }

  if (!opponentId(form)) errors.opponent = 'Choose an opponent.';

  if (!position && format.position === 'required') {
    errors.position = `${format.name} needs your position. Choose one.`;
  } else if (position === 'custom') {
    const stance = form.customPosition.trim();
    if (!stance) errors.customPosition = 'Say what your stance is.';
    else if (stance.length > LIMITS.positionChars) {
      errors.customPosition = `Shorten your stance to ${LIMITS.positionChars} characters or fewer.`;
    }
  }
  return errors;
}

/** Only call once `validate` returns no errors. Empty fields are left out. */
export function toNewSession(form: SetupForm): NewSession {
  const proposition = propositionText(form).trim();
  const position = effectivePosition(form);
  return {
    thinkerId: opponentId(form),
    topic: topicText(form),
    format: form.format,
    difficulty: form.difficulty,
    ...(proposition && { proposition }),
    ...(form.objective && { learningObjective: form.objective }),
    ...(position && { position }),
    ...(position === 'custom' && { customPosition: form.customPosition.trim() }),
  };
}

export const stancePreview = (form: SetupForm): string | undefined => {
  const position = effectivePosition(form);
  if (!position) return undefined;
  return (
    positionLabel({ position, customPosition: form.customPosition.trim() }) || 'Not written yet'
  );
};

const STOPWORDS = new Set(['the', 'a', 'an', 'of', 'and']);

const words = (text: string) =>
  normalise(text)
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOPWORDS.has(w))
    .map((w) => (w.length > 3 ? w.replace(/s$/, '') : w));

export interface ThinkerMatch {
  thinker: ThinkerSummary;
  tags: string[];
}

/** A figure matches only when every word of one of their topic tags is in the topic. */
export function matchThinkers(topic: string, thinkers: readonly ThinkerSummary[]): ThinkerMatch[] {
  const inTopic = new Set(words(topic));
  return thinkers
    .map((thinker) => ({
      thinker,
      tags: thinker.topics.filter((tag) => {
        const needed = words(tag);
        return needed.length > 0 && needed.every((w) => inTopic.has(w));
      }),
    }))
    .filter((m) => m.tags.length > 0)
    .sort((a, b) => b.tags.length - a.tags.length);
}

/** One of the best matches, avoiding the current opponent when there is another. */
export function surprise(
  matches: readonly ThinkerMatch[],
  currentId: string,
  random: () => number = Math.random,
): ThinkerMatch | undefined {
  const top = matches.filter((m) => m.tags.length === matches[0]?.tags.length);
  const others = top.filter((m) => m.thinker.id !== currentId);
  const pool = others.length > 0 ? others : top;
  return pool[Math.floor(random() * pool.length)];
}
