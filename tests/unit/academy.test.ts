import { describe, expect, it } from 'vitest';
import { initialForm } from '../../components/arena/setup.js';
import { challengeOn, pastDays } from '../../components/academy/daily.js';
import {
  challengeDebateLink,
  decodeMatch,
  encodeMatch,
  filterFallacies,
  lessonAfter,
  lessonDebateLink,
  matchOrder,
  nextStep,
  resumeIndex,
} from '../../components/academy/progress.js';
import { FALLACIES, LESSONS, TRACKS } from '../../content/curriculum/index.js';
import type { DailyRecord, ExerciseAttempt } from '../../domain/learning.js';

const [first, second] = TRACKS[0]!.lessons;
const attempt = (lessonId: string, exerciseId: string): ExerciseAttempt => ({
  id: exerciseId,
  exerciseId,
  lessonId,
  answer: 'x',
  at: 1,
});
const params = (link: string) => new URLSearchParams(link.split('?')[1]);

describe('next step', () => {
  it('starts at the first lesson', () => {
    expect(nextStep(TRACKS, { completedLessons: {}, attempts: [] })).toEqual({
      kind: 'start',
      lesson: first,
    });
  });

  it('returns to an unfinished lesson', () => {
    const attempts = [attempt('steelmanning', 'e')];
    expect(nextStep(TRACKS, { completedLessons: {}, attempts }).lesson?.id).toBe('steelmanning');
  });

  it('moves on within the track last finished', () => {
    const done = nextStep(TRACKS, { completedLessons: { [first!.id]: 1 }, attempts: [] });
    expect(done).toEqual({ kind: 'continue', lesson: second });
  });

  it('says when everything is done', () => {
    const completedLessons = Object.fromEntries(LESSONS.map((l) => [l.id, 1]));
    expect(nextStep(TRACKS, { completedLessons, attempts: [] })).toEqual({ kind: 'done' });
  });
});

describe('lesson flow', () => {
  it('resumes at the first unanswered exercise', () => {
    expect(resumeIndex(first!, new Map())).toBe(0);
    expect(resumeIndex(first!, new Map([[first!.exercises[0]!.id, 'a']]))).toBe(1);
    expect(resumeIndex(first!, new Map(first!.exercises.map((e) => [e.id, 'a'])))).toBe(0);
  });

  it('runs on into the next track and stops at the end', () => {
    expect(lessonAfter(TRACKS, TRACKS[0]!.lessons.at(-1)!.id)).toBe(TRACKS[1]!.lessons[0]);
    expect(lessonAfter(TRACKS, LESSONS.at(-1)!.id)).toBeUndefined();
  });

  it('opens the Arena with a format and a topic it knows, for every lesson', () => {
    for (const lesson of LESSONS) {
      const form = initialForm(params(lessonDebateLink(lesson)), () => true);
      expect(form.format).toBe(lesson.practiseIn.format);
      expect(form.topicId).not.toBe('');
    }
  });

  it('carries a challenge topic in its own words', () => {
    const link = challengeDebateLink({ format: 'socratic', topic: 'Is it fair & kind?' }, 'plato');
    expect(initialForm(params(link), () => true)).toMatchObject({
      mode: 'custom',
      customTopic: 'Is it fair & kind?',
      thinkerId: 'plato',
      format: 'socratic',
    });
  });
});

describe('exercises and fallacies', () => {
  it('never lists evidence in the order of the claims', () => {
    const pairs = [{ right: 'a' }, { right: 'b' }, { right: 'c' }];
    expect(matchOrder(pairs).map((p) => p.right)).toEqual(['b', 'c', 'a']);
  });

  it('round-trips a match answer', () => {
    expect(decodeMatch(encodeMatch({ one: 'two', two: 'one' }))).toEqual({
      one: 'two',
      two: 'one',
    });
    expect(decodeMatch('')).toEqual({});
  });

  it('searches names and families', () => {
    expect(filterFallacies(FALLACIES, 'STRAW', '').map((f) => f.id)).toEqual(['straw-man']);
    expect(filterFallacies(FALLACIES, '', 'language').every((f) => f.family === 'language')).toBe(
      true,
    );
    expect(filterFallacies(FALLACIES, 'zzz', '')).toEqual([]);
  });

  it('marks a span that is really in the text', () => {
    for (const p of FALLACIES.flatMap((f) => f.practice)) expect(p.text).toContain(p.span);
  });
});

describe('daily challenge', () => {
  const record = (date: string, challengeId = 'daily-five-heads'): DailyRecord => ({
    date,
    challengeId,
    catalogueVersion: 1,
    status: 'skipped',
    attempts: [],
  });

  it('is the same all day and differs the next', () => {
    expect(challengeOn('2027-01-01', [])).toBe(challengeOn('2027-01-01', []));
    expect(challengeOn('2027-01-01', []).id).not.toBe(challengeOn('2027-01-02', []).id);
  });

  it('keeps the challenge already recorded for the day', () => {
    expect(challengeOn('2027-01-01', [record('2027-01-01')]).id).toBe('daily-five-heads');
  });

  it('lists earlier days newest first, without today', () => {
    const records = [record('2026-12-30'), record('2027-01-01'), record('2026-12-31')];
    expect(pastDays(records, '2027-01-01').map((d) => d.date)).toEqual([
      '2026-12-31',
      '2026-12-30',
    ]);
  });
});
