/** Request and response contracts shared by the browser and the serverless API. */
import { z } from 'zod';
import { LIMITS } from './limits.js';
import { debateDifficultySchema, debateFormatIdSchema, turnIntentSchema } from './formats.js';
import { revisionObjectiveSchema } from './analysis.js';
import { turnClaimSchema, userPositionSchema } from './session.js';
import { sourceReferenceSchema } from './sources.js';

const idSchema = z.string().regex(/^[A-Za-z0-9_-]{1,80}$/);
const text = (max: number) => z.string().trim().min(1).max(max);

/* ---------- errors ---------- */

export const ERROR_CODES = [
  'invalid_request',
  'method_not_allowed',
  'unsupported_media_type',
  'payload_too_large',
  'rate_limited',
  'not_configured',
  'provider_rate_limited',
  'provider_unavailable',
  'provider_timeout',
  'provider_refused',
  'truncated_output',
  'invalid_output',
  'internal',
  // Raised in the browser only.
  'network',
  'aborted',
] as const;
export type ApiErrorCode = (typeof ERROR_CODES)[number];

export const apiErrorBodySchema = z.object({
  error: z.object({
    code: z.enum(ERROR_CODES),
    message: z.string(),
    retryable: z.boolean(),
    requestId: z.string(),
  }),
});
export type ApiErrorBody = z.infer<typeof apiErrorBodySchema>;

/* ---------- debate turn ---------- */

const historySchema = z
  .array(
    z.strictObject({
      role: z.enum(['user', 'assistant']),
      content: text(LIMITS.replyChars),
    }),
  )
  .max(LIMITS.historyMessages)
  .superRefine((history, ctx) => {
    history.forEach((m, i) => {
      if (m.role !== (i % 2 === 0 ? 'user' : 'assistant')) {
        ctx.addIssue({
          code: 'custom',
          message: 'History must alternate user and assistant, starting with user.',
          path: [i, 'role'],
        });
      }
      if (m.role === 'user' && m.content.length > LIMITS.messageChars) {
        ctx.addIssue({ code: 'custom', message: 'Message too long.', path: [i, 'content'] });
      }
    });
    if (history.length % 2 !== 0) {
      ctx.addIssue({ code: 'custom', message: 'History must end with an assistant reply.' });
    }
  });

const debateSettings = {
  sessionId: idSchema,
  thinkerId: z.string().regex(/^[a-z0-9_]{1,60}$/),
  topic: text(LIMITS.topicChars),
  proposition: text(LIMITS.propositionChars).optional(),
  format: debateFormatIdSchema,
  difficulty: debateDifficultySchema,
  position: userPositionSchema.optional(),
  customPosition: text(LIMITS.positionChars).optional(),
};

export const debateTurnRequestSchema = z.strictObject({
  ...debateSettings,
  learningObjective: text(LIMITS.objectiveChars).optional(),
  stageId: z.string().max(40),
  sidesSwapped: z.boolean(),
  intent: turnIntentSchema,
  history: historySchema,
  /** How many earlier messages the client left out to stay within limits. */
  omittedMessages: z.number().int().min(0).max(10_000),
  latestUserMessage: text(LIMITS.messageChars),
});
export type DebateTurnRequest = z.infer<typeof debateTurnRequestSchema>;

export const debateTurnResponseSchema = z.object({
  message: z.string().min(1),
  speaker: z.enum(['opponent', 'moderator']),
  claims: z.array(turnClaimSchema),
  /** Only the supplied passages the reply actually cited. */
  sources: z.array(sourceReferenceSchema),
  unverifiedReferences: z.array(z.string()),
});
export type DebateTurnResponse = z.infer<typeof debateTurnResponseSchema>;

/* ---------- whole-transcript analysis ---------- */

export const transcriptMessageSchema = z.strictObject({
  id: idSchema,
  speaker: z.enum(['user', 'opponent', 'moderator']),
  content: text(LIMITS.replyChars),
  /** Written while the user argued the side opposite to `position`. */
  sidesSwapped: z.boolean().optional(),
});
export type TranscriptMessage = z.infer<typeof transcriptMessageSchema>;

export const transcriptRequestSchema = z
  .strictObject({
    sessionId: idSchema,
    topic: text(LIMITS.topicChars),
    proposition: text(LIMITS.propositionChars).optional(),
    format: debateFormatIdSchema,
    position: text(LIMITS.positionChars).optional(),
    messages: z.array(transcriptMessageSchema).min(1).max(LIMITS.transcriptMessages),
    truncated: z.boolean(),
  })
  .refine((r) => r.messages.some((m) => m.speaker === 'user'), {
    message: 'The transcript has no user message.',
    path: ['messages'],
  })
  .refine((r) => new Set(r.messages.map((m) => m.id)).size === r.messages.length, {
    message: 'Message ids must be unique.',
    path: ['messages'],
  });
export type TranscriptRequest = z.infer<typeof transcriptRequestSchema>;

/* ---------- rewrite ---------- */

export const rewriteRequestSchema = z.strictObject({
  topic: text(LIMITS.topicChars),
  objective: revisionObjectiveSchema,
  /** The opposing message the original was answering, when there was one. */
  context: text(LIMITS.replyChars).optional(),
  original: text(LIMITS.messageChars),
  revision: text(LIMITS.messageChars),
});
export type RewriteRequest = z.infer<typeof rewriteRequestSchema>;

/* ---------- steelman check ---------- */

export const steelmanRequestSchema = z.strictObject({
  sessionId: idSchema,
  topic: text(LIMITS.topicChars),
  argument: z.strictObject({ id: idSchema, content: text(LIMITS.replyChars) }),
  restatement: text(LIMITS.messageChars),
});
export type SteelmanRequest = z.infer<typeof steelmanRequestSchema>;
