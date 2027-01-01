/**
 * Historical simulations. Every consequence is authored: choices move a few
 * named factors, and rules over those factors pick the outcome. No model
 * decides what happens.
 */
import { z } from 'zod';

const id = z.string().regex(/^[a-z0-9][a-z0-9-]{1,79}$/);

const sourced = z.object({
  text: z.string().min(1),
  /** Ids in content/sources that support the text. */
  sourceIds: z.array(z.string()).min(1),
});

const factorSchema = z.object({
  id,
  label: z.string(),
  /** What the factor stands for. It is a teaching device, not a measurement. */
  description: z.string(),
  start: z.number().int().min(-3).max(3),
});

const conditionSchema = z.union([
  z.object({ factorId: id, atLeast: z.number().int() }),
  z.object({ factorId: id, atMost: z.number().int() }),
  z.object({ chose: id }),
]);

const optionSchema = z.object({
  id,
  text: z.string().min(1),
  /** The case a person at the time could have made for it. */
  caseFor: z.string().min(1),
  effects: z.array(z.object({ factorId: id, change: z.number().int().min(-2).max(2) })),
  /** What follows in the simulation. */
  consequence: z.string().min(1),
  /** What the choice gives up. Shown in the review. */
  tradeOff: z.string().min(1),
  /** True for what was really done, revealed only in the review. */
  historical: z.boolean().optional(),
});

const decisionPointSchema = z.object({
  id,
  title: z.string().min(1),
  situation: z.string().min(1),
  /** Used in place of `situation` when an earlier choice changed things. */
  variants: z.array(z.object({ chose: id, situation: z.string().min(1) })).default([]),
  /** Documents and facts a person in this role could have had at this moment. */
  available: z.array(sourced.extend({ id, title: z.string().min(1) })),
  options: z.array(optionSchema).min(2).max(4),
});

export const scenarioSchema = z
  .object({
    id,
    /** Raised when choices or rules change, so a saved run is never misread. */
    version: z.number().int().min(1),
    title: z.string().min(1),
    summary: z.string().min(1).max(240),
    period: z.string().min(1),
    place: z.string().min(1),
    minutes: z.number().int().min(5).max(40),
    briefing: z.array(sourced).min(2),
    role: z.string().min(1),
    objective: z.string().min(1),
    constraints: z.array(z.string().min(1)).min(2),
    stakeholders: z
      .array(sourced.omit({ text: true }).extend({ name: z.string(), interest: z.string() }))
      .min(2),
    factors: z.array(factorSchema).min(2).max(4),
    points: z.array(decisionPointSchema).min(3).max(6),
    /** First match wins. The last one has no conditions, so there is always an outcome. */
    outcomes: z
      .array(z.object({ id, title: z.string(), text: z.string(), when: z.array(conditionSchema) }))
      .min(3),
    /** What really happened. Never mixed with the simulated outcome. */
    historicalOutcome: z.array(sourced).min(1),
    /** Knowledge nobody had at the time. */
    hindsight: z.array(sourced),
    /** What the simulation leaves out or makes simpler. */
    simplifications: z.array(z.string().min(1)).min(2),
    thinkerIds: z.array(z.string()),
    lessonIds: z.array(z.string()),
    debateTopic: z.string().max(200),
    contentStatus: z.enum(['draft', 'reviewed', 'published']),
  })
  .superRefine((s, ctx) => {
    const issue = (message: string) => ctx.addIssue({ code: 'custom', message });
    const factors = new Set(s.factors.map((f) => f.id));
    const earlier = new Set<string>();
    const all: string[] = [];
    for (const p of s.points) {
      for (const v of p.variants) {
        if (!earlier.has(v.chose))
          issue(`${p.id}: variant needs an earlier option, not ${v.chose}`);
      }
      for (const o of p.options) {
        all.push(o.id);
        for (const e of o.effects) if (!factors.has(e.factorId)) issue(`${o.id}: unknown factor`);
      }
      p.options.forEach((o) => earlier.add(o.id));
    }
    if (new Set(all).size !== all.length) issue('Option ids must differ across the scenario.');
    for (const c of s.outcomes.flatMap((o) => o.when)) {
      if ('chose' in c ? !earlier.has(c.chose) : !factors.has(c.factorId)) {
        issue('An outcome refers to something that does not exist.');
      }
    }
    if (s.outcomes.at(-1)!.when.length > 0) issue('The last outcome must have no conditions.');
  });
export type Scenario = z.infer<typeof scenarioSchema>;
export type DecisionPoint = Scenario['points'][number];
export type ScenarioOption = DecisionPoint['options'][number];

export const scenarioRunSchema = z.object({
  id: z.string(),
  scenarioId: z.string(),
  scenarioVersion: z.number().int(),
  startedAt: z.number(),
  updatedAt: z.number(),
  completedAt: z.number().optional(),
  choices: z.array(
    z.object({
      pointId: z.string(),
      optionId: z.string(),
      reason: z.string().max(1000).optional(),
      /** Which documents were open before choosing. */
      consulted: z.array(z.string()),
    }),
  ),
  reflection: z.string().max(4000),
});
export type ScenarioRun = z.infer<typeof scenarioRunSchema>;

export function currentPoint(s: Scenario, run: Pick<ScenarioRun, 'choices'>) {
  return s.points[run.choices.length];
}

export function situationFor(p: DecisionPoint, run: Pick<ScenarioRun, 'choices'>): string {
  const chosen = new Set(run.choices.map((c) => c.optionId));
  return p.variants.find((v) => chosen.has(v.chose))?.situation ?? p.situation;
}

export const optionById = (s: Scenario, optionId: string): ScenarioOption | undefined =>
  s.points.flatMap((p) => p.options).find((o) => o.id === optionId);

export function factorTotals(
  s: Scenario,
  run: Pick<ScenarioRun, 'choices'>,
): Record<string, number> {
  const totals = Object.fromEntries(s.factors.map((f) => [f.id, f.start]));
  for (const c of run.choices) {
    for (const e of optionById(s, c.optionId)?.effects ?? []) {
      totals[e.factorId] = (totals[e.factorId] ?? 0) + e.change;
    }
  }
  return totals;
}

export function outcomeFor(s: Scenario, run: Pick<ScenarioRun, 'choices'>) {
  const totals = factorTotals(s, run);
  const chosen = new Set(run.choices.map((c) => c.optionId));
  return s.outcomes.find((o) =>
    o.when.every((c) =>
      'chose' in c
        ? chosen.has(c.chose)
        : 'atLeast' in c
          ? totals[c.factorId]! >= c.atLeast
          : totals[c.factorId]! <= c.atMost,
    ),
  )!;
}
