import type { Scenario } from '../../domain/scenario.js';
import { chicago1945 } from './chicago-1945.js';
import { mytilene } from './mytilene.js';

export const SCENARIOS: readonly Scenario[] = [mytilene, chicago1945];

export const getScenario = (id: string): Scenario | undefined => SCENARIOS.find((s) => s.id === id);
