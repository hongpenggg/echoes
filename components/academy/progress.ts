/** Pure rules behind the Academy pages: what comes next, and where links lead. */
import { DEBATE_TOPICS, type DebateTopic } from '../../content/topics.js';
import type { FallacyEntry, Lesson, Track } from '../../domain/curriculum.js';
import type { ExerciseAttempt, LearningRecord } from '../../domain/learning.js';

export const LEVELS: Record<Lesson['difficulty'], string> = {
  introductory: 'Introductory',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export const doneCount = (track: Track, completed: LearningRecord['completedLessons']): number =>
  track.lessons.filter((l) => completed[l.id] !== undefined).length;

export interface NextStep {
  kind: 'start' | 'continue' | 'done';
  lesson?: Lesson;
}

/**
 * The lesson last worked on if it is unfinished, then the next one in the track
 * last finished, then the first unfinished one anywhere.
 */
export function nextStep(
  tracks: readonly Track[],
  learning: Pick<LearningRecord, 'completedLessons' | 'attempts'>,
): NextStep {
  const { completedLessons: completed, attempts } = learning;
  const lessons = tracks.flatMap((t) => t.lessons);
  const open = (l: Lesson) => completed[l.id] === undefined;

  const touched = [...attempts]
    .reverse()
    .map((a) => lessons.find((l) => l.id === a.lessonId))
    .find((l) => l && open(l));
  if (touched) return { kind: 'continue', lesson: touched };

  const [latest] = Object.entries(completed).sort((a, b) => b[1] - a[1]);
  if (!latest) return { kind: 'start', lesson: lessons[0] };
  const track = tracks.find((t) => t.lessons.some((l) => l.id === latest[0]));
  const lesson = track?.lessons.find(open) ?? lessons.find(open);
  return lesson ? { kind: 'continue', lesson } : { kind: 'done' };
}

/** The next lesson in reading order, running on into the following track. */
export function lessonAfter(tracks: readonly Track[], lessonId: string): Lesson | undefined {
  const lessons = tracks.flatMap((t) => t.lessons);
  const at = lessons.findIndex((l) => l.id === lessonId);
  return at < 0 ? undefined : lessons[at + 1];
}

/** Latest answer to each exercise. */
export function latestAnswers(attempts: readonly ExerciseAttempt[]): Map<string, string> {
  return new Map(attempts.map((a) => [a.exerciseId, a.answer]));
}

/** Where to resume: the first exercise never answered, or the start. */
export function resumeIndex(lesson: Lesson, answered: ReadonlyMap<string, string>): number {
  const at = lesson.exercises.findIndex((e) => !answered.has(e.id));
  return Math.max(at, 0);
}

/** A suggested topic for practising a lesson: one argued by a related thinker if there is one. */
export function practiceTopic(lesson: Lesson): DebateTopic {
  const related = DEBATE_TOPICS.find((t) => lesson.relatedThinkerIds.includes(t.thinkerId));
  if (related) return related;
  const hash = [...lesson.id].reduce((n, c) => n + c.charCodeAt(0), 0);
  return DEBATE_TOPICS[hash % DEBATE_TOPICS.length]!;
}

export const lessonDebateLink = (lesson: Lesson): string =>
  `/arena?${new URLSearchParams({ format: lesson.practiseIn.format, topic: practiceTopic(lesson).id })}`;

export function challengeDebateLink(
  practise: { format: string; topic: string },
  thinkerId: string | undefined,
): string {
  const params = new URLSearchParams({ format: practise.format, custom: practise.topic });
  if (thinkerId) params.set('thinker', thinkerId);
  return `/arena?${params}`;
}

export function filterFallacies(
  fallacies: readonly FallacyEntry[],
  query: string,
  family: string,
): FallacyEntry[] {
  const needle = query.trim().toLowerCase();
  return fallacies.filter(
    (f) =>
      (!family || f.family === family) &&
      [f.name, ...f.alsoKnownAs, f.definition].some((t) => t.toLowerCase().includes(needle)),
  );
}

/** Evidence in an order that does not give the pairs away, the same on every visit. */
export function matchOrder<T extends { right: string }>(pairs: readonly T[]): T[] {
  const sorted = [...pairs].sort((a, b) => a.right.localeCompare(b.right));
  return sorted.every((p, i) => p === pairs[i]) ? [...sorted.slice(1), sorted[0]!] : sorted;
}

export const encodeMatch = (chosen: Readonly<Record<string, string>>): string =>
  Object.entries(chosen)
    .map(([left, right]) => `${left}>${right}`)
    .join(',');

export const decodeMatch = (answer: string): Record<string, string> =>
  Object.fromEntries(
    answer
      .split(',')
      .map((part) => part.split('>'))
      .filter((p): p is [string, string] => p.length === 2),
  );
