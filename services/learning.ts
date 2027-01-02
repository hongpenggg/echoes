import { z } from 'zod';
import {
  learningSchema,
  localDate,
  type DailyRecord,
  type ExerciseAttempt,
  type LearningRecord,
} from '../domain/learning.js';
import { createStore } from './persistence/store.js';

const MAX_ATTEMPTS = 500;

const initial = (): LearningRecord => ({
  completedLessons: {},
  attempts: [],
  daily: [],
  dismissed: {},
  profileSince: 0,
});

export const learningStore = createStore<LearningRecord>({
  key: 'learning',
  version: 1,
  schema: learningSchema,
  initial,
  salvage: (data) => {
    const partial = z
      .object({ completedLessons: z.record(z.string(), z.number()) })
      .safeParse(data);
    return partial.success ? { ...initial(), ...partial.data } : undefined;
  },
});

export const newAttempt = (fields: Omit<ExerciseAttempt, 'id' | 'at'>): ExerciseAttempt => ({
  id: crypto.randomUUID(),
  at: Date.now(),
  ...fields,
});

export function recordAttempt(attempt: ExerciseAttempt): void {
  learningStore.update((l) => ({ ...l, attempts: [...l.attempts, attempt].slice(-MAX_ATTEMPTS) }));
}

export function completeLesson(lessonId: string): void {
  learningStore.update((l) => ({
    ...l,
    completedLessons: { ...l.completedLessons, [lessonId]: Date.now() },
  }));
}

/** Adds to today's record. The challenge id is fixed by the first visit of the day. */
export function recordDaily(
  challenge: { id: string; catalogueVersion: number },
  change: { status: DailyRecord['status']; attempt?: ExerciseAttempt },
  date = localDate(),
): void {
  learningStore.update((l) => {
    const existing = l.daily.find((d) => d.date === date);
    const record: DailyRecord = {
      date,
      challengeId: challenge.id,
      catalogueVersion: challenge.catalogueVersion,
      // Finishing is never undone by trying again.
      status: existing?.status === 'completed' ? 'completed' : change.status,
      attempts: [...(existing?.attempts ?? []), ...(change.attempt ? [change.attempt] : [])],
    };
    return { ...l, daily: [...l.daily.filter((d) => d.date !== date), record].slice(-400) };
  });
}

export function dismissRecommendation(id: string): void {
  learningStore.update((l) => ({ ...l, dismissed: { ...l.dismissed, [id]: Date.now() } }));
}

/** Starts the learner profile again from now. Debates and lessons are kept. */
export function resetProfile(): void {
  learningStore.update((l) => ({ ...l, profileSince: Date.now(), dismissed: {} }));
}
