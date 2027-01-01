import { z } from 'zod';

export const JOURNAL_TYPES = {
  reflection: 'Reflection after a debate',
  idea: 'Idea or question',
  argument: 'Interesting argument',
  reading: 'Reading note',
  position: 'Position statement',
  unresolved: 'Unresolved question',
} as const;

export const JOURNAL_LIMITS = { title: 160, body: 20_000, tag: 40, tags: 12 } as const;

export const journalEntrySchema = z.object({
  id: z.string().min(1),
  type: z.enum(Object.keys(JOURNAL_TYPES) as [keyof typeof JOURNAL_TYPES]),
  title: z.string().max(JOURNAL_LIMITS.title),
  body: z.string().max(JOURNAL_LIMITS.body),
  tags: z.array(z.string().max(JOURNAL_LIMITS.tag)).max(JOURNAL_LIMITS.tags),
  createdAt: z.number(),
  updatedAt: z.number(),
  archived: z.boolean(),
  links: z.object({
    sessionIds: z.array(z.string()),
    thinkerIds: z.array(z.string()),
    topicIds: z.array(z.string()),
    lessonIds: z.array(z.string()),
    sourceIds: z.array(z.string()),
  }),
});
export type JournalEntry = z.infer<typeof journalEntrySchema>;
export type JournalType = JournalEntry['type'];

/** Confidence is always the user's own number. Nothing in the app infers it. */
const confidence = z.number().int().min(0).max(100);

export const beliefRevisionSchema = z.object({
  id: z.string().min(1),
  position: z.string().min(1).max(2000),
  confidence,
  /** The user's own description of what happened to their view. */
  change: z.enum(['changed', 'refined', 'same_but_clearer', 'less_sure']),
  reason: z.string().max(2000).optional(),
  reflection: z.string().max(4000).optional(),
  linkedSessionIds: z.array(z.string()),
  linkedSourceIds: z.array(z.string()),
  createdAt: z.number(),
});
export type BeliefRevision = z.infer<typeof beliefRevisionSchema>;

export const beliefSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1).max(300),
  initialPosition: z.string().min(1).max(2000),
  confidence,
  createdAt: z.number(),
  updatedAt: z.number(),
  revisitAt: z.number().optional(),
  revisions: z.array(beliefRevisionSchema),
  tags: z.array(z.string().max(JOURNAL_LIMITS.tag)).max(JOURNAL_LIMITS.tags),
});
export type BeliefRecord = z.infer<typeof beliefSchema>;

export const CHANGE_LABELS: Record<BeliefRevision['change'], string> = {
  changed: 'I changed my view',
  refined: 'I refined my view',
  same_but_clearer: 'Same view, but I understand the other side better',
  less_sure: 'I am less sure than I was',
};
