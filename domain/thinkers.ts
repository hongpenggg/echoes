import { z } from 'zod';

export const figureCategorySchema = z.enum([
  'historical_person',
  'fictional_character',
  'composite_persona',
]);
export type FigureCategory = z.infer<typeof figureCategorySchema>;

export const FIGURE_LABELS: Record<FigureCategory, string> = {
  historical_person: 'Historical person',
  fictional_character: 'Fictional character',
  composite_persona: 'Composite persona',
};

/** The light record every page needs. Rich profiles are loaded separately. */
export const thinkerSummarySchema = z.object({
  id: z.string().regex(/^[a-z0-9_]+$/),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  category: figureCategorySchema,
  title: z.string().min(1),
  era: z.string().min(1),
  /** Negative years are BCE. null means unknown or not applicable. */
  birthYear: z.number().int().nullable(),
  deathYear: z.number().int().nullable(),
  datesApproximate: z.boolean().optional(),
  region: z.string().optional(),
  /** For fictional characters: the work and author they come from. */
  fictionalOrigin: z.string().optional(),
  topics: z.array(z.string()).min(1),
  shortDescription: z.string().min(1),
  historicalContext: z.string().min(1),
});
export type ThinkerSummary = z.infer<typeof thinkerSummarySchema>;

export function formatYear(year: number): string {
  return year < 0 ? `${-year} BCE` : `${year}`;
}

export function lifespan(t: ThinkerSummary): string | undefined {
  if (t.birthYear === null && t.deathYear === null) return undefined;
  const prefix = t.datesApproximate ? 'c. ' : '';
  if (t.birthYear === null) return `d. ${prefix}${formatYear(t.deathYear!)}`;
  if (t.deathYear === null) return `b. ${prefix}${formatYear(t.birthYear)}`;
  if (t.birthYear < 0 && t.deathYear < 0) {
    return `${prefix}${-t.birthYear}–${-t.deathYear} BCE`;
  }
  return `${prefix}${formatYear(t.birthYear)}–${formatYear(t.deathYear)}`;
}
