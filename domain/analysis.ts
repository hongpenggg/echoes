import { z } from 'zod';
import { evidenceRefSchema } from './evaluation.js';

export const REASONING_PATTERNS = {
  possible_fallacy: 'Possible fallacy',
  weak_evidence: 'Weak evidence',
  unsupported: 'Unsupported claim',
  ambiguity: 'Ambiguous term',
  missing_warrant: 'Missing link',
  causal_leap: 'Causal leap',
} as const;
export const reasoningPatternSchema = z.enum(
  Object.keys(REASONING_PATTERNS) as [keyof typeof REASONING_PATTERNS],
);

export const reasoningFlagSchema = z.object({
  id: z.string(),
  pattern: reasoningPatternSchema,
  /** e.g. "Straw man" when the pattern is a possible fallacy. */
  name: z.string().max(80).optional(),
  evidence: evidenceRefSchema,
  explanation: z.string().min(1).max(800),
  improvement: z.string().min(1).max(800),
  certainty: z.enum(['low', 'medium', 'high']),
  /** The user's own verdict on the flag. */
  userVerdict: z.enum(['agree', 'not_applicable', 'uncertain']).optional(),
});
export type ReasoningFlag = z.infer<typeof reasoningFlagSchema>;

export const liveAnalysisSchema = z.object({
  userClaims: z.array(z.string().max(400)).max(5),
  opponentClaims: z.array(z.string().max(400)).max(5),
  synthesis: z.string().max(800),
  flags: z.array(reasoningFlagSchema).max(5),
  definitions: z.array(z.object({ term: z.string().max(80), note: z.string().max(400) })).max(4),
  /** Id of the last message this analysis covers. */
  throughMessageId: z.string(),
  createdAt: z.number(),
});
export type LiveAnalysis = z.infer<typeof liveAnalysisSchema>;

/* ---------- argument map ---------- */

export const NODE_KINDS = [
  'thesis',
  'claim',
  'premise',
  'evidence',
  'assumption',
  'objection',
  'rebuttal',
  'question',
] as const;
export const RELATION_KINDS = [
  'supports',
  'refutes',
  'depends_on',
  'qualifies',
  'evidences',
  'responds_to',
] as const;
export const argumentNodeKindSchema = z.enum(NODE_KINDS);
export const argumentRelationKindSchema = z.enum(RELATION_KINDS);
export type ArgumentNodeKind = z.infer<typeof argumentNodeKindSchema>;
export type ArgumentRelationKind = z.infer<typeof argumentRelationKindSchema>;

export const NODE_KIND_LABELS: Record<ArgumentNodeKind, string> = {
  thesis: 'Central claim',
  claim: 'Claim',
  premise: 'Premise',
  evidence: 'Evidence',
  assumption: 'Assumption',
  objection: 'Objection',
  rebuttal: 'Rebuttal',
  question: 'Open question',
};
export const RELATION_LABELS: Record<ArgumentRelationKind, string> = {
  supports: 'supports',
  refutes: 'challenges',
  depends_on: 'depends on',
  qualifies: 'qualifies',
  evidences: 'is evidence for',
  responds_to: 'responds to',
};

export const argumentNodeSchema = z.object({
  id: z.string().min(1),
  kind: argumentNodeKindSchema,
  text: z.string().min(1).max(400),
  /** `analyst` marks the model's interpretation rather than something a speaker said. */
  speaker: z.enum(['user', 'opponent', 'analyst']),
  messageIds: z.array(z.string()).max(8),
  sourceIds: z.array(z.string()).optional(),
  notes: z.string().max(600).optional(),
  status: z.enum(['supported', 'contested', 'unresolved', 'revised']).optional(),
  uncertain: z.boolean(),
});
export type ArgumentNode = z.infer<typeof argumentNodeSchema>;

export const argumentEdgeSchema = z.object({
  id: z.string().min(1),
  sourceId: z.string(),
  targetId: z.string(),
  kind: argumentRelationKindSchema,
  explanation: z.string().max(600).optional(),
});
export type ArgumentEdge = z.infer<typeof argumentEdgeSchema>;

export const argumentMapSchema = z.object({
  id: z.string(),
  sessionId: z.string(),
  version: z.number().int(),
  nodes: z.array(argumentNodeSchema).min(1).max(40),
  edges: z.array(argumentEdgeSchema).max(80),
  truncated: z.boolean(),
  updatedAt: z.number(),
});
export type ArgumentMap = z.infer<typeof argumentMapSchema>;

/* ---------- rewrite ---------- */

export const REVISION_OBJECTIVES = {
  define_term: 'Define the key term',
  add_evidence: 'Add evidence',
  state_warrant: 'State why the evidence supports the claim',
  answer_objection: 'Answer the objection',
  qualify_claim: 'Qualify the claim',
  tighten: 'Say it more clearly',
} as const;
export const revisionObjectiveSchema = z.enum(
  Object.keys(REVISION_OBJECTIVES) as [keyof typeof REVISION_OBJECTIVES],
);
export type RevisionObjective = z.infer<typeof revisionObjectiveSchema>;

export const revisionFeedbackSchema = z.object({
  objectiveMet: z.enum(['yes', 'partly', 'no']),
  explanation: z.string().min(1).max(800),
  improved: z.array(z.string().max(400)).max(4),
  remaining: z.array(z.string().max(400)).max(4),
});
export type RevisionFeedback = z.infer<typeof revisionFeedbackSchema>;

/* ---------- steelman ---------- */

export const restatementJudgementSchema = z.object({
  verdict: z.enum(['fair', 'partly_fair', 'unfair']),
  explanation: z.string().min(1).max(1000),
  captured: z.array(z.string().max(400)).max(5),
  /** Points of the original argument the restatement left out, quoted from it. */
  missing: z.array(evidenceRefSchema.extend({ note: z.string().max(400) })).max(5),
  distorted: z.array(z.string().max(400)).max(4),
});
export type RestatementJudgement = z.infer<typeof restatementJudgementSchema>;
