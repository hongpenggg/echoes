import { describe, expect, it } from 'vitest';
import { getLesson } from '../../content/curriculum/index.js';
import { SCENARIOS, getScenario } from '../../content/scenarios/index.js';
import * as ancient from '../../content/sources/ancient.js';
import * as modern from '../../content/sources/modern.js';
import * as own from '../../content/sources/scenarios.js';
import { getThinker } from '../../content/thinkers/index.js';
import { sourceRecordSchema } from '../../domain/library.js';
import { MAX_RUNS, scenarioStore, startRun } from '../../services/scenarios.js';
import { outcomeFor, scenarioSchema, type Scenario } from '../../domain/scenario.js';

const sources = [...ancient.SOURCES, ...modern.SOURCES, ...own.SOURCES];
const sourceIds = new Set(sources.map((s) => s.id));

const citedBy = (s: Scenario) =>
  [
    ...s.briefing,
    ...s.stakeholders,
    ...s.points.flatMap((p) => p.available),
    ...s.historicalOutcome,
    ...s.hindsight,
  ].flatMap((entry) => entry.sourceIds);

/** Every possible run, as the list of options chosen. */
const runsOf = (s: Scenario) =>
  s.points.reduce<{ pointId: string; optionId: string; consulted: string[] }[][]>(
    (runs, point) =>
      runs.flatMap((choices) =>
        point.options.map((o) => [
          ...choices,
          { pointId: point.id, optionId: o.id, consulted: [] },
        ]),
      ),
    [[]],
  );

describe('scenario sources', () => {
  it('are valid records with ids that are unique across groups', () => {
    for (const source of own.SOURCES) sourceRecordSchema.parse(source);
    expect(sourceIds.size).toBe(sources.length);
  });
});

describe.each(SCENARIOS)('$id', (scenario) => {
  it('matches the schema and can be looked up', () => {
    expect(() => scenarioSchema.parse(scenario)).not.toThrow();
    expect(getScenario(scenario.id)).toBe(scenario);
  });

  it('cites only known sources, thinkers and lessons', () => {
    expect(citedBy(scenario).filter((id) => !sourceIds.has(id))).toEqual([]);
    expect(scenario.thinkerIds.filter((id) => !getThinker(id))).toEqual([]);
    expect(scenario.lessonIds.filter((id) => !getLesson(id))).toEqual([]);
  });

  it('marks at most one historical option at each point', () => {
    for (const point of scenario.points) {
      expect(point.options.filter((o) => o.historical).length).toBeLessThanOrEqual(1);
    }
  });

  it('can reach every outcome', () => {
    const reached = new Set(
      runsOf(scenario).map((choices) => outcomeFor(scenario, { choices }).id),
    );
    expect([...reached].sort()).toEqual(scenario.outcomes.map((o) => o.id).sort());
  });
});

describe('saved runs', () => {
  const fill = (completedAt?: number) =>
    scenarioStore.set(
      Array.from({ length: MAX_RUNS }, (_, i) => ({
        ...startRun(SCENARIOS[0]!),
        id: `run-${i}`,
        updatedAt: i,
        completedAt,
      })),
    );

  it('makes room by dropping the oldest finished run', () => {
    fill(1);
    startRun(SCENARIOS[0]!);
    const ids = scenarioStore.get().map((r) => r.id);
    expect(ids).toHaveLength(MAX_RUNS);
    expect(ids).not.toContain('run-0');
  });

  it('never drops an unfinished run', () => {
    fill();
    startRun(SCENARIOS[0]!);
    expect(scenarioStore.get()).toHaveLength(MAX_RUNS + 1);
  });
});
