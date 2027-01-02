/** Sources, passages and rich thinker profiles. */
import { z } from 'zod';

const id = z.string().regex(/^[a-z0-9][a-z0-9_-]{1,79}$/);

/** A book, article, speech or reference entry that has been looked up and found. */
export const sourceRecordSchema = z.object({
  id,
  title: z.string().min(1),
  author: z.string().min(1),
  translator: z.string().optional(),
  /** When the work was first written or published. Free text, because ancient dates are ranges. */
  originalDate: z.string().optional(),
  /** Which edition or translation the record points to. */
  edition: z.string().optional(),
  sourceType: z.enum(['primary', 'secondary', 'reference']),
  /** Publisher, archive or institution that hosts it. */
  publisher: z.string().min(1),
  /** The page a reader should open. */
  url: z.url(),
  /** Plain text of the same edition, used to check quotations. Required to hold any. */
  textUrl: z.url().optional(),
  rights: z.enum(['public_domain', 'open_licence', 'in_copyright']),
  rightsNote: z.string().optional(),
  thinkerIds: z.array(z.string()),
  /** ISO date on which the record and its passages were last checked. */
  reviewedAt: z.iso.date(),
});
export type SourceRecord = z.infer<typeof sourceRecordSchema>;

export const passageSchema = z.object({
  id,
  sourceId: id,
  /** `quote` is exact text from the edition. `summary` is our paraphrase of it. */
  kind: z.enum(['quote', 'summary']),
  text: z.string().min(20).max(1200),
  /** Book, chapter, section or act, as the edition itself numbers them. */
  locator: z.string().min(1),
  thinkerIds: z.array(z.string()).min(1),
  /** Plain words a user might type when this passage is relevant. */
  concepts: z.array(z.string().min(2)).min(2).max(14),
  /** One sentence on what is going on, e.g. who is speaking in a dialogue. */
  context: z.string().optional(),
});
export type Passage = z.infer<typeof passageSchema>;

const sourcedText = z.object({
  text: z.string().min(1),
  /** Ids of source records that support the statement. */
  sourceIds: z.array(id).min(1),
});

export const thinkerProfileSchema = z.object({
  id: z.string().regex(/^[a-z0-9_]+$/),
  traditions: z.array(z.string()),
  disciplines: z.array(z.string()).min(1),
  biography: sourcedText,
  keyIdeas: z
    .array(
      z.object({
        id,
        title: z.string().min(1),
        summary: z.string().min(1),
        sourceIds: z.array(id).min(1),
        /** True when this is our reading, not something the source states outright. */
        interpretation: z.boolean().optional(),
      }),
    )
    .min(2)
    .max(6),
  majorWorks: z.array(
    z.object({ title: z.string(), date: z.string().optional(), note: z.string().optional() }),
  ),
  /** Where a newcomer should begin. */
  startWith: z.string().optional(),
  criticisms: z.array(sourcedText).min(1),
  debateGuidance: z.object({
    style: z.string().min(1),
    corePositions: z.array(z.string()).min(2),
    knownNuances: z.array(z.string()),
    /** Subjects on which no position is documented. */
    undocumented: z.array(z.string()),
    anachronismWarnings: z.array(z.string()),
  }),
  sourceIds: z.array(id).min(1),
  /** `draft`: prepared with AI help and checked against its sources, not yet by a human editor. */
  contentStatus: z.enum(['draft', 'reviewed', 'published']),
});
export type ThinkerProfile = z.infer<typeof thinkerProfileSchema>;
