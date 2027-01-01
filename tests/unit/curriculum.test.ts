import { describe, expect, it } from 'vitest';
import {
  CHALLENGE_TYPES,
  dailyChallengeSchema,
  fallacySchema,
  trackSchema,
} from '../../domain/curriculum.js';
import { RECOMMENDED_LESSON_IDS } from '../../domain/learning.js';
import { THINKERS } from '../../content/thinkers/index.js';
import {
  challengeFor,
  DAILY_CHALLENGES,
  FALLACIES,
  getLesson,
  LESSONS,
  TRACKS,
} from '../../content/curriculum/index.js';

const exercises = [
  ...LESSONS.flatMap((l) => l.exercises),
  ...DAILY_CHALLENGES.map((c) => c.exercise),
];
const unique = (ids: string[]) => expect(ids.length - new Set(ids).size).toBe(0);

describe('curriculum', () => {
  it('matches its schemas', () => {
    for (const t of TRACKS) trackSchema.parse(t);
    for (const f of FALLACIES) fallacySchema.parse(f);
    for (const c of DAILY_CHALLENGES) dailyChallengeSchema.parse(c);
  });

  it('uses every id once', () => {
    unique(LESSONS.map((l) => l.id));
    unique(exercises.map((e) => e.id));
    unique(FALLACIES.flatMap((f) => [f.id, ...f.practice.map((p) => p.id)]));
    for (const e of exercises) {
      if (e.type === 'choice') unique(e.options.map((o) => o.id));
      if (e.type === 'match') unique(e.pairs.flatMap((p) => [p.left, p.right]));
    }
  });

  it('only links to lessons and thinkers that exist', () => {
    const wanted = [
      ...RECOMMENDED_LESSON_IDS,
      ...LESSONS.flatMap((l) => l.prerequisites),
      ...DAILY_CHALLENGES.map((c) => c.lessonId),
    ];
    expect(wanted.filter((id) => !getLesson(id))).toEqual([]);
    const thinkers = new Set(THINKERS.map((t) => t.id));
    expect(LESSONS.flatMap((l) => l.relatedThinkerIds).filter((id) => !thinkers.has(id))).toEqual(
      [],
    );
  });

  it('puts prerequisites before the lessons that need them', () => {
    const order = new Map(LESSONS.map((l, i) => [l.id, i]));
    for (const l of LESSONS) {
      for (const p of l.prerequisites)
        expect(order.get(p)!, `${l.id} needs ${p}`).toBeLessThan(order.get(l.id)!);
    }
  });

  it('quotes each fallacy example exactly, including cases where the label fails', () => {
    for (const f of FALLACIES) for (const p of f.practice) expect(p.text).toContain(p.span);
    const verdicts = FALLACIES.flatMap((f) => f.practice.map((p) => p.verdict));
    expect(verdicts.filter((v) => v !== 'applies').length).toBeGreaterThan(10);
  });

  it('does not put the right answer in one favourite position', () => {
    const positions = exercises.flatMap((e) =>
      e.type === 'choice' ? [e.options.findIndex((o) => o.correct)] : [],
    );
    for (const at of [0, 1, 2]) {
      expect(positions.filter((p) => p === at).length / positions.length).toBeLessThan(0.5);
    }
  });

  it('gives every kind of challenge, and the same one all day', () => {
    expect(new Set(DAILY_CHALLENGES.map((c) => c.type)).size).toBe(
      Object.keys(CHALLENGE_TYPES).length,
    );
    expect(challengeFor('2027-01-05')).toBe(challengeFor('2027-01-05'));
    expect(challengeFor('2027-01-05')).not.toBe(challengeFor('2027-01-06'));
  });
});
