/** Pure helpers for showing a simulation. Rules and outcomes live in domain/scenario. */
import type { DecisionPoint, Scenario, ScenarioRun } from '../../domain/scenario.js';

const LEVEL_WORDS = ['Very little', 'Little', 'Middling', 'Much', 'Very much'] as const;

/** Five coarse steps on purpose, so a factor never reads as a score. */
export function factorLevel(total: number): { step: number; word: string } {
  const step = total <= -3 ? 1 : total < 0 ? 2 : total === 0 ? 3 : total < 3 ? 4 : 5;
  return { step, word: LEVEL_WORDS[step - 1]! };
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * Content tends to list what was really done first, so the order is mixed to keep
 * position from giving it away. The same run always sees the same order.
 */
export function orderedOptions(point: DecisionPoint, runId: string): DecisionPoint['options'] {
  return [...point.options].sort((a, b) => hash(runId + a.id) - hash(runId + b.id));
}

/** A run can only be read against the exact version of the scenario it was played on. */
export function playableScenario(
  run: Pick<ScenarioRun, 'scenarioVersion' | 'choices'>,
  scenario: Scenario | undefined,
): Scenario | undefined {
  if (!scenario || scenario.version !== run.scenarioVersion) return undefined;
  const fits = run.choices.every((c, i) => {
    const point = scenario.points[i];
    return point?.id === c.pointId && point.options.some((o) => o.id === c.optionId);
  });
  return fits ? scenario : undefined;
}

export const unique = (ids: readonly string[]): string[] => [...new Set(ids)];

/** Every source the scenario rests on, in the order a reader meets them. */
export function scenarioSourceIds(s: Scenario): string[] {
  return unique(
    [
      ...s.briefing,
      ...s.stakeholders,
      ...s.points.flatMap((p) => p.available),
      ...s.historicalOutcome,
      ...s.hindsight,
    ].flatMap((x) => x.sourceIds),
  );
}
