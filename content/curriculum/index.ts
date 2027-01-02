import type { DailyChallenge, Lesson, Track } from '../../domain/curriculum.js';
import { dailyIndex } from '../../domain/learning.js';
import { track as advancedArgumentation } from './advanced-argumentation.js';
import { track as argumentConstruction } from './argument-construction.js';
import { track as criticalThinking } from './critical-thinking.js';
import { CHALLENGE_CATALOGUE_VERSION, DAILY_CHALLENGES } from './daily-challenges.js';
import { track as evidence } from './evidence-and-scientific-reasoning.js';
import { track as foundations } from './foundations-of-logic.js';
import { track as rhetoric } from './rhetoric-and-persuasion.js';

export { FALLACIES } from './fallacies.js';
export { CHALLENGE_CATALOGUE_VERSION, DAILY_CHALLENGES };

/** About 300 KB of text, so load this from lazy components only. */
export const TRACKS: readonly Track[] = [
  foundations,
  argumentConstruction,
  rhetoric,
  criticalThinking,
  evidence,
  advancedArgumentation,
];

export const LESSONS: readonly Lesson[] = TRACKS.flatMap((t) => t.lessons);

const lessonsById = new Map(LESSONS.map((l) => [l.id, l]));
export const getLesson = (id: string): Lesson | undefined => lessonsById.get(id);
export const trackOf = (lessonId: string): Track | undefined =>
  TRACKS.find((t) => t.lessons.some((l) => l.id === lessonId));

export const challengeFor = (date: string): DailyChallenge =>
  DAILY_CHALLENGES[dailyIndex(date, DAILY_CHALLENGES.length)]!;
