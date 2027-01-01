import type { FigureCategory, ThinkerSummary } from '../../domain/thinkers.js';

export interface LibraryFilters {
  query: string;
  category: FigureCategory | '';
  topic: string;
}

/** Lower case without accents, so "niccolo" finds Niccolò. */
export const normalise = (text: string) =>
  text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const searchText = (t: ThinkerSummary) =>
  normalise(
    [t.name, t.title, t.era, t.region, t.fictionalOrigin, ...t.topics].filter(Boolean).join(' '),
  );

/** Every word of the query has to appear somewhere in the record. */
export function matchesQuery(thinker: ThinkerSummary, query: string): boolean {
  const text = searchText(thinker);
  return normalise(query)
    .split(/\s+/)
    .every((word) => text.includes(word));
}

export function filterThinkers(
  thinkers: readonly ThinkerSummary[],
  { query, category, topic }: LibraryFilters,
): ThinkerSummary[] {
  return thinkers.filter(
    (t) =>
      (!category || t.category === category) &&
      (!topic || t.topics.includes(topic)) &&
      matchesQuery(t, query),
  );
}

export const allTopics = (thinkers: readonly ThinkerSummary[]) =>
  [...new Set(thinkers.flatMap((t) => t.topics))].sort((a, b) => a.localeCompare(b));

/** Figures with dates go on the timeline, oldest first. Everyone else is listed apart. */
export function splitForTimeline(thinkers: readonly ThinkerSummary[]) {
  const dated = thinkers
    .filter((t) => t.category === 'historical_person')
    .sort((a, b) => (a.birthYear ?? 0) - (b.birthYear ?? 0));
  return { dated, undated: thinkers.filter((t) => t.category !== 'historical_person') };
}

export const AXIS_START = -600;

/** Where a year falls between the start of the axis and `end`, as a percentage. */
export function axisPercent(year: number, end: number): number {
  const ratio = (year - AXIS_START) / (end - AXIS_START);
  return Math.min(100, Math.max(0, ratio * 100));
}
