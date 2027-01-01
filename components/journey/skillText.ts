import type { SkillSummary } from '../../domain/learning.js';
import { TREND_MIN_SESSIONS } from '../../domain/learning.js';

const TRENDS = {
  higher: 'Trend: higher in your recent debates than in earlier ones.',
  lower: 'Trend: lower in your recent debates than in earlier ones.',
  steady: 'Trend: about the same in your recent and earlier debates.',
} as const;

export function countText(count: number): string {
  if (count === 0) return 'Not enough to assess yet.';
  if (count === 1) return 'One assessed debate so far.';
  return `${count} assessed debates.`;
}

export function trendText(summary: SkillSummary): string | undefined {
  if (summary.trend) return TRENDS[summary.trend];
  if (summary.count === 0) return undefined;
  return `A trend needs at least ${TREND_MIN_SESSIONS}.`;
}
