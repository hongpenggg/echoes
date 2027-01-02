import { z } from 'zod';
import { scenarioRunSchema, type Scenario, type ScenarioRun } from '../domain/scenario.js';
import { createStore, salvageList } from './persistence/store.js';

export const MAX_RUNS = 40;

export const scenarioStore = createStore<ScenarioRun[]>({
  key: 'scenarios',
  version: 1,
  schema: z.array(scenarioRunSchema),
  initial: () => [],
  salvage: salvageList(scenarioRunSchema),
});

export function startRun(scenario: Pick<Scenario, 'id' | 'version'>): ScenarioRun {
  const now = Date.now();
  const run: ScenarioRun = {
    id: crypto.randomUUID(),
    scenarioId: scenario.id,
    scenarioVersion: scenario.version,
    startedAt: now,
    updatedAt: now,
    choices: [],
    reflection: '',
  };
  scenarioStore.update((all) => {
    const next = [run, ...all];
    if (next.length <= MAX_RUNS) return next;
    const oldest = next.filter((r) => r.completedAt).sort((a, b) => a.updatedAt - b.updatedAt)[0];
    return oldest ? next.filter((r) => r !== oldest) : next;
  });
  return run;
}

function updateRun(id: string, change: (r: ScenarioRun) => ScenarioRun): void {
  scenarioStore.update((all) =>
    all.map((r) => (r.id === id ? { ...change(r), updatedAt: Date.now() } : r)),
  );
}

/** Records a decision. Ignored if that point has already been decided. */
export function choose(
  run: Pick<ScenarioRun, 'id'>,
  scenario: Scenario,
  choice: ScenarioRun['choices'][number],
): void {
  updateRun(run.id, (r) => {
    if (scenario.points[r.choices.length]?.id !== choice.pointId) return r;
    const choices = [...r.choices, choice];
    return choices.length === scenario.points.length
      ? { ...r, choices, completedAt: Date.now() }
      : { ...r, choices };
  });
}

export const setReflection = (id: string, reflection: string): void =>
  updateRun(id, (r) => ({ ...r, reflection }));

export function deleteRun(id: string): void {
  scenarioStore.update((all) => all.filter((r) => r.id !== id));
}
