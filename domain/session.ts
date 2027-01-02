import { z } from 'zod';
import { debateEvaluationSchema } from './evaluation.js';
import {
  argumentMapSchema,
  liveAnalysisSchema,
  restatementJudgementSchema,
  revisionFeedbackSchema,
  revisionObjectiveSchema,
} from './analysis.js';
import {
  debateDifficultySchema,
  debateFormatIdSchema,
  progressSchema,
  turnIntentSchema,
} from './formats.js';
import { LIMITS } from './limits.js';

export const turnClaimSchema = z.object({
  text: z.string().min(1).max(500),
  /** `documented` claims must cite a retrieved source; the rest is role-play. */
  basis: z.enum(['documented', 'interpretation', 'speculation']),
  sourceIds: z.array(z.string()),
});
export type TurnClaim = z.infer<typeof turnClaimSchema>;

export const debateMessageSchema = z.object({
  id: z.string().min(1),
  role: z.enum(['user', 'opponent', 'moderator']),
  text: z.string().min(1),
  timestamp: z.number(),
  intent: turnIntentSchema.optional(),
  /** The user wrote this after swapping sides, arguing against their declared position. */
  sidesSwapped: z.boolean().optional(),
  stageId: z.string().optional(),
  claims: z.array(turnClaimSchema).optional(),
  /** Passages that were supplied to the model and that it cited. */
  sourceIds: z.array(z.string()).optional(),
  /** References the model mentioned on its own. Never treated as verified. */
  unverifiedReferences: z.array(z.string()).optional(),
  judgement: restatementJudgementSchema.optional(),
});
export type DebateMessage = z.infer<typeof debateMessageSchema>;

export const annotationSchema = z.object({
  id: z.string(),
  messageId: z.string(),
  note: z.string().max(LIMITS.noteChars),
  createdAt: z.number(),
  updatedAt: z.number(),
});
export type DebateAnnotation = z.infer<typeof annotationSchema>;

export const revisionSchema = z.object({
  id: z.string(),
  messageId: z.string(),
  objective: revisionObjectiveSchema,
  text: z.string().min(1),
  feedback: revisionFeedbackSchema.optional(),
  createdAt: z.number(),
});
export type ArgumentRevision = z.infer<typeof revisionSchema>;

export const LEARNING_OBJECTIVES = [
  'Improve my reasoning',
  'Practise using evidence',
  'Defend a position',
  'Understand an opposing view',
  'Explore a philosophical question',
  'Practise rebuttals',
] as const;

export const userPositionSchema = z.enum(['for', 'against', 'undecided', 'custom']);

export const debateSessionSchema = z.object({
  id: z.string().min(1),
  title: z.string().max(LIMITS.titleChars).optional(),
  createdAt: z.number(),
  updatedAt: z.number(),
  completedAt: z.number().optional(),
  status: z.enum(['active', 'completed', 'abandoned']),
  /** How a completed debate came to an end. */
  endedBy: z.enum(['user', 'format']).optional(),
  thinkerId: z.string().min(1),
  topic: z.string().min(1),
  proposition: z.string().optional(),
  format: debateFormatIdSchema,
  difficulty: debateDifficultySchema,
  learningObjective: z.string().optional(),
  position: userPositionSchema.optional(),
  customPosition: z.string().optional(),
  progress: progressSchema,
  messages: z.array(debateMessageSchema),
  analysis: liveAnalysisSchema.optional(),
  evaluation: debateEvaluationSchema.optional(),
  argumentMap: argumentMapSchema.optional(),
  annotations: z.array(annotationSchema),
  revisions: z.array(revisionSchema),
});
export type DebateSession = z.infer<typeof debateSessionSchema>;

/** A user message with no reply after it: the request failed or the page was closed. */
export function pendingUserMessage(
  session: Pick<DebateSession, 'messages'>,
): DebateMessage | undefined {
  const last = session.messages.at(-1);
  return last?.role === 'user' ? last : undefined;
}

export function argumentMessages(session: Pick<DebateSession, 'messages'>): DebateMessage[] {
  return session.messages.filter(
    (m) => m.role === 'user' && (!m.intent || m.intent === 'argue' || m.intent === 'restate'),
  );
}

export function positionLabel(
  s: Pick<DebateSession, 'position' | 'customPosition'>,
): string | undefined {
  switch (s.position) {
    case 'for':
      return 'For';
    case 'against':
      return 'Against';
    case 'undecided':
      return 'Undecided';
    case 'custom':
      return s.customPosition;
    default:
      return undefined;
  }
}
