import { z } from 'zod';

export const sourceReferenceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  author: z.string().optional(),
  work: z.string().optional(),
  publicationYear: z.number().int().optional(),
  sourceType: z.enum(['primary', 'secondary', 'reference', 'dataset']),
  url: z.url().optional(),
  publisher: z.string().optional(),
  locator: z.string().optional(),
  excerpt: z.string().optional(),
  verificationStatus: z.enum(['verified', 'unverified']),
  accessedAt: z.number().optional(),
});
export type SourceReference = z.infer<typeof sourceReferenceSchema>;
