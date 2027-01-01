import { THINKERS } from '../../content/thinkers/index.js';
import { getProfile } from '../../content/thinkers/profiles/index.js';
import type { ThinkerSummary } from '../../domain/thinkers.js';
import type { ProfileFacets } from './filter.js';

export type LibraryEntry = ThinkerSummary & ProfileFacets & { profiled: boolean };

/** Summaries joined with what their profiles say. Large, so lazy pages only. */
export const LIBRARY: readonly LibraryEntry[] = THINKERS.map((t) => {
  const profile = getProfile(t.id);
  return {
    ...t,
    profiled: profile !== undefined,
    traditions: profile?.traditions ?? [],
    disciplines: profile?.disciplines ?? [],
    works: profile?.majorWorks.map((w) => w.title) ?? [],
  };
});
