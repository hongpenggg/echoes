/**
 * The learner profile: what reports have shown, what that suggests, and why.
 *
 * Everything here is computed from stored debates by plain rules. No model
 * decides what somebody is good or bad at, and deleting a debate removes its
 * influence.
 */
import { z } from 'zod';
import type { ReasoningFlag } from './analysis.js';
import { CRITERIA, type CriterionId } from './evaluation.js';
import type { DebateSession } from './session.js';

/** Scored debates needed before anything is called a trend. */
export const TREND_MIN_SESSIONS = 3;
/** Debates that must show the same issue before it leads to a recommendation. */
export const REPEAT_MIN_SESSIONS = 2;
/** Only recent debates count, so an old habit does not follow anyone forever. */
export const RECENT_WINDOW = 5;
export const LOW_SCORE = 2;

export interface SkillObservation {
  sessionId: string;
  at: number;
  criterion: CriterionId;
  score: number;
  messageIds: string[];
}

export function observationsFrom(
  sessions: readonly DebateSession[],
  since = 0,
): SkillObservation[] {
  return sessions
    .flatMap((s) =>
      (s.evaluation?.criteria ?? []).flatMap((c) =>
        c.score === null || c.evidence.length === 0 || s.evaluation!.evaluatedAt < since
          ? []
          : [
              {
                sessionId: s.id,
                at: s.evaluation!.evaluatedAt,
                criterion: c.id,
                score: c.score,
                messageIds: c.evidence.map((e) => e.messageId),
              },
            ],
      ),
    )
    .sort((a, b) => a.at - b.at);
}

export interface SkillSummary {
  criterion: CriterionId;
  /** Oldest first. */
  observations: SkillObservation[];
  count: number;
  from?: number;
  to?: number;
  /** Absent until there are enough debates to compare. */
  trend?: 'higher' | 'lower' | 'steady';
}

const mean = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Compares the later half with the earlier half. A description, not a statistical test. */
export function summariseSkills(observations: readonly SkillObservation[]): SkillSummary[] {
  return CRITERIA.map(({ id }) => {
    const own = observations.filter((o) => o.criterion === id);
    const summary: SkillSummary = { criterion: id, observations: own, count: own.length };
    if (own.length === 0) return summary;
    summary.from = own[0]!.at;
    summary.to = own.at(-1)!.at;
    if (own.length >= TREND_MIN_SESSIONS) {
      const half = Math.floor(own.length / 2);
      const change =
        mean(own.slice(-half).map((o) => o.score)) - mean(own.slice(0, half).map((o) => o.score));
      summary.trend = change >= 0.75 ? 'higher' : change <= -0.75 ? 'lower' : 'steady';
    }
    return summary;
  });
}

interface Rule {
  id: string;
  /** Finishes the sentence "In N recent debates, ...". */
  finding: string;
  lessonIds: readonly [string, ...string[]];
}

const CRITERION_RULES: Record<CriterionId, Rule> = {
  clarity: {
    id: 'clarity',
    finding: 'your reviewer found key claims or terms hard to pin down',
    lessonIds: ['defining-terms', 'clarity-and-signposting'],
  },
  reasoning: {
    id: 'reasoning',
    finding: 'a conclusion went further than its reasons',
    lessonIds: ['validity-and-soundness', 'chains-of-reasoning'],
  },
  evidence: {
    id: 'evidence',
    finding: 'factual claims were left without support',
    lessonIds: ['claim-evidence-warrant', 'study-design-and-sources'],
  },
  engagement: {
    id: 'engagement',
    finding: "your replies passed over your opponent's main point",
    lessonIds: ['steelmanning', 'concession-and-qualification'],
  },
  counterargument: {
    id: 'counterargument',
    finding: 'a strong objection was left unanswered',
    lessonIds: ['concession-and-qualification', 'dialectic-and-synthesis'],
  },
  fairness: {
    id: 'fairness',
    finding: 'the opposing view was stated more weakly than your opponent put it',
    lessonIds: ['steelmanning', 'socratic-questioning'],
  },
  calibration: {
    id: 'calibration',
    finding: 'claims were stated with more certainty than the support allowed',
    lessonIds: ['scope-and-qualification', 'falsifiability-and-uncertainty'],
  },
};

const PATTERN_RULES: Partial<Record<ReasoningFlag['pattern'], Rule>> = {
  causal_leap: {
    id: 'causal_leap',
    finding: 'one thing was said to cause another without ruling out other explanations',
    lessonIds: ['correlation-and-causation', 'confounders'],
  },
  ambiguity: {
    id: 'ambiguity',
    finding: 'a key term shifted or was left undefined',
    lessonIds: ['defining-terms'],
  },
  missing_warrant: {
    id: 'missing_warrant',
    finding: 'evidence was given without saying how it supports the claim',
    lessonIds: ['claim-evidence-warrant'],
  },
};

export interface Recommendation {
  id: string;
  reason: string;
  /** The debates the reason is based on, newest first. */
  sessionIds: string[];
  lessonIds: readonly string[];
  latestAt: number;
}

export function recommend(
  sessions: readonly DebateSession[],
  options: { since?: number; dismissed?: Readonly<Record<string, number>> } = {},
): Recommendation[] {
  const { since = 0, dismissed = {} } = options;
  const out: Recommendation[] = [];

  const add = (rule: Rule, hits: Array<{ sessionId: string; at: number }>, outOf: number) => {
    // After a dismissal only new evidence counts, and it has to repeat again.
    const fresh = hits.filter((h) => h.at > (dismissed[rule.id] ?? 0));
    if (fresh.length < REPEAT_MIN_SESSIONS) return;
    const newest = [...fresh].sort((a, b) => b.at - a.at);
    out.push({
      id: rule.id,
      reason: `In ${fresh.length} of your last ${outOf} assessed debates, ${rule.finding}.`,
      sessionIds: newest.map((h) => h.sessionId),
      lessonIds: rule.lessonIds,
      latestAt: newest[0]!.at,
    });
  };

  const observations = observationsFrom(sessions, since);
  for (const { id } of CRITERIA) {
    const recent = observations.filter((o) => o.criterion === id).slice(-RECENT_WINDOW);
    add(
      CRITERION_RULES[id],
      recent.filter((o) => o.score <= LOW_SCORE),
      recent.length,
    );
  }

  const analysed = sessions
    .filter((s) => s.analysis && s.analysis.createdAt >= since)
    .sort((a, b) => a.analysis!.createdAt - b.analysis!.createdAt)
    .slice(-RECENT_WINDOW);
  for (const [pattern, rule] of Object.entries(PATTERN_RULES)) {
    add(
      rule,
      analysed
        .filter((s) =>
          s.analysis!.flags.some(
            (f) =>
              f.pattern === pattern && f.userVerdict !== 'not_applicable' && f.certainty !== 'low',
          ),
        )
        .map((s) => ({ sessionId: s.id, at: s.analysis!.createdAt })),
      analysed.length,
    );
  }

  // Two rules can point to the same lesson. Keep the better supported one.
  const seenLessons = new Set<string>();
  return out
    .sort((a, b) => b.sessionIds.length - a.sessionIds.length || b.latestAt - a.latestAt)
    .filter((r) => {
      const first = r.lessonIds[0]!;
      if (seenLessons.has(first)) return false;
      seenLessons.add(first);
      return true;
    });
}

/** One suggestion from a single report. Worded about that debate, never about the person. */
export function lessonForReport(session: DebateSession): { lessonId: string; why: string } | null {
  const lowest = (session.evaluation?.criteria ?? [])
    .filter((c) => c.score !== null && c.score <= 3)
    .sort((a, b) => a.score! - b.score!)[0];
  if (!lowest) return null;
  return {
    lessonId: CRITERION_RULES[lowest.id].lessonIds[0],
    why: `${CRITERIA.find((c) => c.id === lowest.id)!.label} had the most room to grow in this debate.`,
  };
}

/** Every lesson a rule can point to, so tests can check that they all exist. */
export const RECOMMENDED_LESSON_IDS: readonly string[] = [
  ...new Set(
    [...Object.values(CRITERION_RULES), ...Object.values(PATTERN_RULES)].flatMap(
      (r) => r.lessonIds,
    ),
  ),
];

/* ---------- stored learning records ---------- */

export const exerciseAttemptSchema = z.object({
  id: z.string(),
  exerciseId: z.string(),
  lessonId: z.string().optional(),
  /** Chosen option id, match result as left>right pairs, or the written answer. */
  answer: z.string().max(4000),
  /** Absent for written answers, which are not graded. */
  correct: z.boolean().optional(),
  at: z.number(),
});
export type ExerciseAttempt = z.infer<typeof exerciseAttemptSchema>;

export const dailyRecordSchema = z.object({
  /** The learner's own calendar date, YYYY-MM-DD. */
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  challengeId: z.string(),
  catalogueVersion: z.number().int(),
  status: z.enum(['attempted', 'completed', 'skipped']),
  attempts: z.array(exerciseAttemptSchema),
});
export type DailyRecord = z.infer<typeof dailyRecordSchema>;

export const learningSchema = z.object({
  completedLessons: z.record(z.string(), z.number()),
  attempts: z.array(exerciseAttemptSchema),
  daily: z.array(dailyRecordSchema),
  dismissed: z.record(z.string(), z.number()),
  /** Reports before this moment are ignored, after a profile reset. */
  profileSince: z.number(),
});
export type LearningRecord = z.infer<typeof learningSchema>;

export function localDate(now = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** The same date and catalogue always give the same item, and consecutive days differ. */
export function dailyIndex(date: string, catalogueSize: number): number {
  const [y, m, d] = date.split('-').map(Number);
  const day = Math.floor(Date.UTC(y!, m! - 1, d) / 86_400_000);
  return ((day % catalogueSize) + catalogueSize) % catalogueSize;
}
