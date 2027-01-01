/** Roundtables: shared state, and the rules that decide who speaks next. */
import { z } from 'zod';
import { LIMITS } from './limits.js';
import { turnClaimSchema } from './session.js';

export const ROUNDTABLE_ROLES = {
  open: 'Open participant',
  advocate: 'Advocate',
  critic: 'Critic',
  mediator: 'Mediator',
  specialist: 'Specialist',
} as const;
export const roundtableRoleSchema = z.enum(
  Object.keys(ROUNDTABLE_ROLES) as [keyof typeof ROUNDTABLE_ROLES],
);
export type RoundtableRole = z.infer<typeof roundtableRoleSchema>;

export const ROUNDTABLE_STYLES = {
  exploratory: {
    label: 'Exploratory',
    description: 'Participants build on each other and look for what is at stake.',
  },
  structured: {
    label: 'Structured',
    description: 'Everyone states a view first. After that they answer each other in turn.',
  },
  adversarial: {
    label: 'Adversarial but civil',
    description: 'Participants press hard on the weakest claim on the table.',
  },
} as const;
export const roundtableStyleSchema = z.enum(
  Object.keys(ROUNDTABLE_STYLES) as [keyof typeof ROUNDTABLE_STYLES],
);
export type RoundtableStyle = z.infer<typeof roundtableStyleSchema>;

export const ROUNDTABLE_LIMITS = {
  minParticipants: 2,
  maxParticipants: 5,
  /** Contributions generated before control returns to the user. */
  turnsPerRound: 2,
  /** Contributions between automatic moderator summaries. */
  summaryEvery: 6,
  messages: 60,
  claims: 24,
} as const;

export const participantSchema = z.object({
  thinkerId: z.string().regex(/^[a-z0-9_]{1,60}$/),
  role: roundtableRoleSchema,
  /** A perspective the user asked this participant to take. Labelled as counterfactual. */
  stance: z.string().max(200).optional(),
});
export type Participant = z.infer<typeof participantSchema>;

export const sharedClaimSchema = z.object({
  id: z.string(),
  speakerId: z.string(),
  messageId: z.string(),
  text: z.string().max(500),
  basis: turnClaimSchema.shape.basis,
  sourceIds: z.array(z.string()),
  status: z.enum(['open', 'challenged', 'agreed']),
});
export type SharedClaim = z.infer<typeof sharedClaimSchema>;

/** `user`, `moderator`, or a participant's thinker id. */
export const roundtableMessageSchema = z.object({
  id: z.string(),
  speakerId: z.string(),
  text: z.string().min(1),
  timestamp: z.number(),
  kind: z.enum(['contribution', 'intervention', 'summary']),
  /** Who the user asked to answer. */
  addressedTo: z.string().optional(),
  /** Participant or user this contribution answers. */
  respondsTo: z.string().optional(),
  claims: z.array(turnClaimSchema).optional(),
  sourceIds: z.array(z.string()).optional(),
});
export type RoundtableMessage = z.infer<typeof roundtableMessageSchema>;

const point = z.object({ text: z.string(), speakerIds: z.array(z.string()) });
export const roundtableSynthesisSchema = z.object({
  agreements: z.array(point),
  disagreements: z.array(point),
  definitions: z.array(z.string()),
  strongest: z.array(z.object({ speakerId: z.string(), messageId: z.string(), text: z.string() })),
  unanswered: z.array(z.string()),
  mismatches: z.array(z.string()),
  summary: z.string(),
  throughMessageId: z.string(),
  createdAt: z.number(),
});
export type RoundtableSynthesis = z.infer<typeof roundtableSynthesisSchema>;

export const roundtableSessionSchema = z.object({
  id: z.string(),
  createdAt: z.number(),
  updatedAt: z.number(),
  completedAt: z.number().optional(),
  status: z.enum(['active', 'completed']),
  topic: z.string().min(1),
  style: roundtableStyleSchema,
  learningObjective: z.string().optional(),
  participants: z
    .array(participantSchema)
    .min(ROUNDTABLE_LIMITS.minParticipants)
    .max(ROUNDTABLE_LIMITS.maxParticipants),
  messages: z.array(roundtableMessageSchema),
  claims: z.array(sharedClaimSchema),
  synthesis: roundtableSynthesisSchema.optional(),
});
export type RoundtableSession = z.infer<typeof roundtableSessionSchema>;

type SpeakerState = Pick<RoundtableSession, 'participants' | 'claims' | 'style'> & {
  messages: ReadonlyArray<Omit<RoundtableMessage, 'timestamp'>>;
};

/**
 * Chooses the next speaker. In order: someone the user addressed; anyone who
 * has not spoken; then a score that favours people whose claim has just been
 * challenged or who were directly answered, and those who have spoken least.
 * The same person never speaks twice running unless the user asks them to.
 */
export function nextSpeaker(state: SpeakerState): string {
  const ids = state.participants.map((p) => p.thinkerId);
  const last = state.messages.at(-1);
  if (last?.kind === 'intervention' && last.addressedTo && ids.includes(last.addressedTo)) {
    return last.addressedTo;
  }
  const turns = (id: string) =>
    state.messages.filter((m) => m.kind === 'contribution' && m.speakerId === id).length;
  const silent = ids.filter((id) => turns(id) === 0);
  if (silent.length > 0) return silent[0]!;

  const lastContribution = state.messages.findLast((m) => m.kind === 'contribution');
  const candidates = ids.filter((id) => id !== lastContribution?.speakerId);
  const fewest = Math.min(...candidates.map(turns));
  const score = (id: string) => {
    let value = -3 * (turns(id) - fewest);
    if (lastContribution?.respondsTo === id) value += 3;
    const challenged = state.claims.filter((c) => c.speakerId === id && c.status === 'challenged');
    value += Math.min(challenged.length, 2);
    const role = state.participants.find((p) => p.thinkerId === id)?.role;
    if (role === 'critic' && state.style === 'adversarial') value += 0.5;
    const sinceSpoke =
      state.messages.length - state.messages.findLastIndex((m) => m.speakerId === id);
    return value + Math.min(sinceSpoke, 10) / 20;
  };
  return candidates.reduce((best, id) => (score(id) > score(best) ? id : best));
}

/** True when enough has been said since the last summary to need another. */
export function summaryDue(state: Pick<RoundtableSession, 'messages'>): boolean {
  const lastSummary = state.messages.findLastIndex((m) => m.kind === 'summary');
  const since = state.messages.slice(lastSummary + 1).filter((m) => m.kind === 'contribution');
  return since.length >= ROUNDTABLE_LIMITS.summaryEvery;
}

/* ---------- API contracts ---------- */

const requestMessageSchema = z.strictObject({
  id: z.string().regex(/^[A-Za-z0-9_-]{1,80}$/),
  speakerId: z.string().regex(/^[a-z0-9_]{1,60}$/),
  kind: roundtableMessageSchema.shape.kind,
  text: z.string().trim().min(1).max(LIMITS.messageChars),
  addressedTo: z.string().max(60).optional(),
  respondsTo: z.string().max(60).optional(),
});

const baseRequest = {
  sessionId: z.string().regex(/^[A-Za-z0-9_-]{1,80}$/),
  topic: z.string().trim().min(1).max(LIMITS.propositionChars),
  style: roundtableStyleSchema,
  learningObjective: z.string().trim().min(1).max(LIMITS.objectiveChars).optional(),
  participants: z
    .array(participantSchema.strict())
    .min(ROUNDTABLE_LIMITS.minParticipants)
    .max(ROUNDTABLE_LIMITS.maxParticipants),
  messages: z.array(requestMessageSchema).max(ROUNDTABLE_LIMITS.messages),
  claims: z.array(sharedClaimSchema.strict()).max(ROUNDTABLE_LIMITS.claims),
};

interface Shape {
  participants: Participant[];
  messages: Array<z.infer<typeof requestMessageSchema>>;
}
function consistent(r: Shape, ctx: z.RefinementCtx): void {
  const ids = new Set(r.participants.map((p) => p.thinkerId));
  if (ids.size !== r.participants.length) {
    ctx.addIssue({ code: 'custom', message: 'Participants must differ.', path: ['participants'] });
  }
  r.messages.forEach((m, i) => {
    const expected =
      m.kind === 'intervention' ? 'user' : m.kind === 'summary' ? 'moderator' : undefined;
    if (expected ? m.speakerId !== expected : !ids.has(m.speakerId)) {
      ctx.addIssue({ code: 'custom', message: 'Unknown speaker.', path: ['messages', i] });
    }
  });
  if (new Set(r.messages.map((m) => m.id)).size !== r.messages.length) {
    ctx.addIssue({ code: 'custom', message: 'Message ids must differ.', path: ['messages'] });
  }
}

export const roundtableTurnRequestSchema = z.strictObject(baseRequest).superRefine(consistent);
export type RoundtableTurnRequest = z.infer<typeof roundtableTurnRequestSchema>;

export const roundtableSynthesisRequestSchema = z
  .strictObject(baseRequest)
  .superRefine(consistent)
  .refine((r) => r.messages.some((m) => m.kind === 'contribution'), 'Nothing to summarise yet.');

export const roundtableTurnResponseSchema = z.object({
  speakerId: z.string(),
  message: z.string().min(1),
  respondsTo: z.string().optional(),
  claims: z.array(turnClaimSchema),
  /** Claims already on the table that this turn challenges or accepts. */
  updates: z.array(z.object({ claimId: z.string(), status: z.enum(['challenged', 'agreed']) })),
  sourceIds: z.array(z.string()),
});
export type RoundtableTurnResponse = z.infer<typeof roundtableTurnResponseSchema>;
