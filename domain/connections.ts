import { z } from 'zod';

const id = z.string().regex(/^[a-z0-9][a-z0-9_-]{1,79}$/);

export const NODE_TYPES = {
  thinker: 'Person or character',
  tradition: 'School or tradition',
  concept: 'Idea',
  work: 'Work',
} as const;

export const RELATION_TYPES = {
  influenced: 'influenced',
  critiqued: 'criticised',
  taught: 'taught',
  associated_with: 'belongs to',
  developed_from: 'developed from',
  reacted_against: 'reacted against',
  shares_concept: 'shares an idea with',
  authored: 'wrote',
  praised: 'praised',
  /** Contact only: met, worked with or wrote to. Says nothing about influence. */
  knew: 'met or wrote to',
} as const;

/** How firmly a connection is known. Never shown by colour alone. */
export const CONNECTION_BASIS = {
  documented: 'Documented influence or contact',
  tradition: 'Shared tradition',
  interpretive: 'Interpretive comparison',
} as const;

const keys = <T extends object>(o: T) => Object.keys(o) as [keyof T & string];

export const connectionNodeSchema = z.object({
  /** For a thinker, the same id as in content/thinkers. */
  id,
  type: z.enum(keys(NODE_TYPES)),
  label: z.string().min(1).max(80),
  /** One or two sentences. Omitted for thinkers, who have a profile. */
  description: z.string().max(400).optional(),
  sourceIds: z.array(z.string()),
});
export type ConnectionNode = z.infer<typeof connectionNodeSchema>;

export const connectionSchema = z.object({
  id,
  from: id,
  to: id,
  type: z.enum(keys(RELATION_TYPES)),
  basis: z.enum(keys(CONNECTION_BASIS)),
  /** What the connection is, and for interpretive ones, that no influence is claimed. */
  description: z.string().min(20).max(400),
  period: z.string().optional(),
  sourceIds: z.array(z.string()).min(1),
});
export type Connection = z.infer<typeof connectionSchema>;
