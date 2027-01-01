import type { FigureCategory, ThinkerSummary } from '../../domain/thinkers.js';

/** What a full profile adds to search and filtering. Empty for figures without one. */
export interface ProfileFacets {
  traditions: readonly string[];
  disciplines: readonly string[];
  works: readonly string[];
}
export type Searchable = ThinkerSummary & Partial<ProfileFacets>;

export const FACETS = ['topic', 'discipline', 'tradition', 'era', 'region'] as const;
export type Facet = (typeof FACETS)[number];
export type LibraryFilters = { query: string; category: FigureCategory | '' } & Record<
  Facet,
  string
>;
export const NO_FILTERS: LibraryFilters = {
  query: '',
  category: '',
  topic: '',
  discipline: '',
  tradition: '',
  era: '',
  region: '',
};

const VALUES: Record<Facet, (t: Searchable) => readonly string[]> = {
  topic: (t) => t.topics,
  discipline: (t) => t.disciplines ?? [],
  tradition: (t) => t.traditions ?? [],
  era: (t) => [t.era],
  // "Germany and England" should be found under both.
  region: (t) => t.region?.split(/,\s*|\s+and\s+/) ?? [],
};

/** Lower case without accents, so "niccolo" finds Niccolò. */
export const normalise = (text: string) =>
  text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

const cache = new WeakMap<Searchable, string>();
function searchText(t: Searchable): string {
  let text = cache.get(t);
  if (text === undefined) {
    const parts = [t.name, t.title, t.era, t.region, t.fictionalOrigin, ...t.topics];
    parts.push(...(t.traditions ?? []), ...(t.disciplines ?? []), ...(t.works ?? []));
    text = normalise(parts.filter(Boolean).join(' '));
    cache.set(t, text);
  }
  return text;
}

/** Every word of the query has to appear somewhere in the record. */
export function matchesQuery(thinker: Searchable, query: string): boolean {
  const text = searchText(thinker);
  return normalise(query)
    .split(/\s+/)
    .every((word) => text.includes(word));
}

export function filterThinkers<T extends Searchable>(
  thinkers: readonly T[],
  filters: LibraryFilters,
): T[] {
  return thinkers.filter(
    (t) =>
      (!filters.category || t.category === filters.category) &&
      FACETS.every((f) => !filters[f] || VALUES[f](t).includes(filters[f])) &&
      matchesQuery(t, filters.query),
  );
}

/**
 * The choices for one filter, each counted as if it were picked alongside the
 * other filters. Choices that would show nobody are left out unless selected.
 */
export function facetOptions<T extends Searchable>(
  thinkers: readonly T[],
  filters: LibraryFilters,
  facet: Facet,
): Array<{ value: string; count: number }> {
  const pool = filterThinkers(thinkers, { ...filters, [facet]: '' });
  const counts = new Map<string, number>();
  for (const t of pool) {
    for (const v of new Set(VALUES[facet](t))) counts.set(v, (counts.get(v) ?? 0) + 1);
  }
  const selected = filters[facet];
  if (selected && !counts.has(selected)) counts.set(selected, 0);
  return [...counts]
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => a.value.localeCompare(b.value));
}

/** Figures with dates go on the timeline, oldest first. Everyone else is listed apart. */
export function splitForTimeline<T extends ThinkerSummary>(thinkers: readonly T[]) {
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
