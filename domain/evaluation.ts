import { z } from 'zod';

export const CRITERIA = [
  {
    id: 'clarity',
    label: 'Clarity',
    question: 'Are claims expressed clearly and precisely?',
  },
  {
    id: 'reasoning',
    label: 'Reasoning',
    question: 'Do conclusions follow from the stated premises?',
  },
  {
    id: 'evidence',
    label: 'Evidence',
    question: 'Are factual claims supported by relevant, credible evidence?',
  },
  {
    id: 'engagement',
    label: 'Engagement',
    question: 'Does the user address the actual opposing argument?',
  },
  {
    id: 'counterargument',
    label: 'Counterargument',
    question: 'Does the user anticipate or respond to substantive objections?',
  },
  {
    id: 'fairness',
    label: 'Intellectual fairness',
    question: 'Does the user represent opposing views accurately and acknowledge valid points?',
  },
  {
    id: 'calibration',
    label: 'Calibration',
    question: 'Does the user qualify claims and admit uncertainty where it is due?',
  },
] as const;

export const CRITERION_IDS = CRITERIA.map((c) => c.id) as unknown as readonly [
  'clarity',
  'reasoning',
  'evidence',
  'engagement',
  'counterargument',
  'fairness',
  'calibration',
];
export const criterionIdSchema = z.enum(CRITERION_IDS);
export type CriterionId = z.infer<typeof criterionIdSchema>;

export const SCORE_LABELS: Record<number, string> = {
  1: 'Needs work',
  2: 'Developing',
  3: 'Solid',
  4: 'Strong',
  5: 'Excellent',
};

/** An excerpt that has been checked to occur in the message it cites. */
export const evidenceRefSchema = z.object({
  messageId: z.string().min(1),
  excerpt: z.string().min(1).max(600),
});
export type EvidenceRef = z.infer<typeof evidenceRefSchema>;

export const criterionResultSchema = z.object({
  id: criterionIdSchema,
  /** null means there was not enough evidence to assess this criterion. */
  score: z.number().int().min(1).max(5).nullable(),
  summary: z.string().min(1).max(800),
  evidence: z.array(evidenceRefSchema).max(6),
  improvement: z.string().max(800),
  confidence: z.enum(['low', 'medium', 'high']).optional(),
});
export type CriterionResult = z.infer<typeof criterionResultSchema>;

export const findingSchema = z.object({
  text: z.string().min(1).max(1000),
  evidence: z.array(evidenceRefSchema).max(4),
});
export type Finding = z.infer<typeof findingSchema>;

export const debateEvaluationSchema = z.object({
  criteria: z.array(criterionResultSchema),
  strongest: findingSchema.nullable(),
  weakest: findingSchema.nullable(),
  bestEngagement: findingSchema.nullable(),
  unansweredObjection: findingSchema.nullable(),
  assumptions: z.array(findingSchema).max(4),
  concessions: z.array(findingSchema).max(4),
  evidenceQuality: z.string().max(800),
  nextSteps: z.array(z.string().min(1).max(400)).min(1).max(3),
  /** True when early turns were left out because the debate was too long to send whole. */
  truncated: z.boolean(),
  evaluatedAt: z.number(),
});
export type DebateEvaluation = z.infer<typeof debateEvaluationSchema>;
