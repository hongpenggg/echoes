import { z } from 'zod';
import {
  rewriteRequestSchema,
  steelmanRequestSchema,
  transcriptRequestSchema,
} from '../../domain/api.js';
import {
  argumentNodeKindSchema,
  argumentRelationKindSchema,
  reasoningPatternSchema,
  type ArgumentMap,
  type LiveAnalysis,
  type RestatementJudgement,
  type RevisionFeedback,
} from '../../domain/analysis.js';
import { createEndpoint, prepared, type EndpointDeps } from '../endpoint.js';
import { ApiError } from '../errors.js';
import { excerptOccursIn, TranscriptIndex } from '../evidence.js';
import { MOCK_LABEL, opening } from '../mock.js';
import {
  argumentMapPrompt,
  liveAnalysisPrompt,
  rewritePrompt,
  steelmanPrompt,
} from '../prompts/evaluator.js';

const line = (max: number) => z.string().trim().min(1).max(max);
const certainty = z.enum(['low', 'medium', 'high']);

/* ---------- live analysis ---------- */

const rawAnalysisSchema = z.object({
  userClaims: z.array(line(400)).max(8).default([]),
  opponentClaims: z.array(line(400)).max(8).default([]),
  synthesis: line(800),
  flags: z
    .array(
      z.object({
        pattern: reasoningPatternSchema,
        name: z.string().trim().max(80).nullish(),
        evidence: z.object({ messageId: z.string(), excerpt: z.string() }),
        explanation: line(800),
        improvement: line(800),
        certainty: certainty.catch('low'),
      }),
    )
    .max(8)
    .default([]),
  definitions: z
    .array(z.object({ term: line(80), note: line(400) }))
    .max(8)
    .default([]),
});

export const createAnalyzeHandler = (deps?: EndpointDeps) =>
  createEndpoint(
    {
      feature: 'analyze',
      tier: 'analysis',
      request: transcriptRequestSchema,
      maxTokens: 1_500,
      temperature: 0.2,
      prepare(request) {
        const index = new TranscriptIndex(request.messages);
        return prepared({
          messages: liveAnalysisPrompt(request, index),
          output: rawAnalysisSchema,
          finish(raw): LiveAnalysis {
            return {
              userClaims: raw.userClaims.slice(0, 5),
              opponentClaims: raw.opponentClaims.slice(0, 5),
              synthesis: raw.synthesis,
              flags: raw.flags
                .flatMap((f, i) => {
                  const [evidence] = index.verify([f.evidence], ['user']);
                  if (!evidence) return [];
                  return [
                    {
                      id: `flag-${i + 1}`,
                      pattern: f.pattern,
                      ...(f.name ? { name: f.name } : {}),
                      evidence,
                      explanation: f.explanation,
                      improvement: f.improvement,
                      certainty: f.certainty,
                    },
                  ];
                })
                .slice(0, 5),
              definitions: raw.definitions.slice(0, 4),
              throughMessageId: request.messages.at(-1)!.id,
              createdAt: Date.now(),
            };
          },
          mock() {
            const user = index.lines.filter((l) => l.speaker === 'user').at(-1)!;
            return {
              userClaims: [`${MOCK_LABEL} ${user.text.slice(0, 100)}`],
              opponentClaims: ['A general claim has to survive its hardest case.'],
              synthesis: 'You and your opponent disagree about how far the claim reaches.',
              flags: [
                {
                  pattern: 'unsupported' as const,
                  evidence: { messageId: user.id, excerpt: opening(user.text, 60) },
                  explanation: 'The claim is stated without a reason.',
                  improvement: 'Add the reason you find most convincing.',
                  certainty: 'low' as const,
                },
              ],
              definitions: [],
            };
          },
        });
      },
    },
    deps,
  );

/* ---------- argument map ---------- */

const rawMapSchema = z.object({
  nodes: z
    .array(
      z.object({
        id: z.string().min(1).max(40),
        kind: argumentNodeKindSchema,
        text: line(400),
        speaker: z.enum(['user', 'opponent', 'analyst']),
        messageIds: z.array(z.string()).default([]),
        notes: z.string().trim().max(600).nullish(),
        status: z
          .enum(['supported', 'contested', 'unresolved', 'revised'])
          .optional()
          .catch(undefined),
        uncertain: z.boolean().default(false),
      }),
    )
    .min(1)
    .max(40),
  edges: z
    .array(
      z.object({
        from: z.string(),
        to: z.string(),
        kind: argumentRelationKindSchema,
        explanation: z.string().trim().max(600).nullish(),
      }),
    )
    .max(80)
    .default([]),
});

export const createArgumentMapHandler = (deps?: EndpointDeps) =>
  createEndpoint(
    {
      feature: 'argument-map',
      tier: 'analysis',
      request: transcriptRequestSchema,
      maxTokens: 4_000,
      temperature: 0.2,
      prepare(request) {
        const index = new TranscriptIndex(request.messages);
        return prepared({
          messages: argumentMapPrompt(request, index),
          output: rawMapSchema,
          finish(raw): ArgumentMap {
            const seen = new Set<string>();
            const nodes = raw.nodes.flatMap((n) => {
              if (seen.has(n.id)) return [];
              const messages = [...new Set(n.messageIds)].flatMap((id) => index.resolve(id) ?? []);
              const spoken = messages.filter((m) => m.speaker === n.speaker);
              // A point attributed to a speaker must trace to something they said.
              if (n.speaker !== 'analyst' && spoken.length === 0) return [];
              seen.add(n.id);
              return [
                {
                  id: n.id,
                  kind: n.kind,
                  text: n.text,
                  speaker: n.speaker,
                  messageIds: (n.speaker === 'analyst' ? messages : spoken)
                    .map((m) => m.id)
                    .slice(0, 8),
                  ...(n.notes ? { notes: n.notes } : {}),
                  ...(n.status ? { status: n.status } : {}),
                  uncertain: n.uncertain || n.speaker === 'analyst',
                },
              ];
            });
            if (nodes.length === 0) throw new ApiError('invalid_output', 'no traceable nodes');
            const edgeKeys = new Set<string>();
            const edges = raw.edges.flatMap((e) => {
              const key = `${e.from}>${e.to}>${e.kind}`;
              if (e.from === e.to || !seen.has(e.from) || !seen.has(e.to) || edgeKeys.has(key)) {
                return [];
              }
              edgeKeys.add(key);
              return [
                {
                  id: `e${edgeKeys.size}`,
                  sourceId: e.from,
                  targetId: e.to,
                  kind: e.kind,
                  ...(e.explanation ? { explanation: e.explanation } : {}),
                },
              ];
            });
            const now = Date.now();
            return {
              id: `map-${now}`,
              sessionId: request.sessionId,
              version: 1,
              nodes,
              edges,
              truncated: request.truncated,
              updatedAt: now,
            };
          },
          mock() {
            const nodes = index.lines
              .filter((l) => l.speaker !== 'moderator')
              .slice(0, 8)
              .map((l, i) => ({
                id: `n${i + 1}`,
                kind: (i === 0 ? 'thesis' : l.speaker === 'user' ? 'rebuttal' : 'objection') as
                  'thesis' | 'rebuttal' | 'objection',
                text: l.text.replace(MOCK_LABEL, '').trim().slice(0, 110),
                speaker: l.speaker as 'user' | 'opponent',
                messageIds: [l.id],
                status: 'contested' as const,
                uncertain: i > 2,
              }));
            return {
              nodes: [
                ...nodes,
                {
                  id: 'a1',
                  kind: 'assumption' as const,
                  text: `${MOCK_LABEL} An unstated assumption.`,
                  speaker: 'analyst' as const,
                  messageIds: [],
                },
              ],
              edges: [
                ...nodes.slice(1).map((n, i) => ({
                  from: n.id,
                  to: nodes[i]!.id,
                  kind: (n.speaker === 'user' ? 'responds_to' : 'refutes') as
                    'responds_to' | 'refutes',
                  explanation: 'It answers the point before it.',
                })),
                { from: 'n1', to: 'a1', kind: 'depends_on' as const, explanation: 'Left unsaid.' },
              ],
            };
          },
        });
      },
    },
    deps,
  );

/* ---------- rewrite ---------- */

const rawRewriteSchema = z.object({
  objectiveMet: z.enum(['yes', 'partly', 'no']),
  explanation: line(800),
  improved: z.array(line(400)).max(6).default([]),
  remaining: z.array(line(400)).max(6).default([]),
});

export const createRewriteHandler = (deps?: EndpointDeps) =>
  createEndpoint(
    {
      feature: 'rewrite',
      tier: 'evaluator',
      request: rewriteRequestSchema,
      maxTokens: 900,
      temperature: 0.2,
      prepare: (request) =>
        prepared({
          messages: rewritePrompt(request),
          output: rawRewriteSchema,
          finish: (raw): RevisionFeedback => ({
            ...raw,
            improved: raw.improved.slice(0, 4),
            remaining: raw.remaining.slice(0, 4),
          }),
          mock: () => ({
            objectiveMet: 'partly' as const,
            explanation: `${MOCK_LABEL} The revision is longer than the original.`,
            improved: ['The claim is more specific.'],
            remaining: ['The evidence is still missing.'],
          }),
        }),
    },
    deps,
  );

/* ---------- steelman check ---------- */

const rawSteelmanSchema = z.object({
  verdict: z.enum(['fair', 'partly_fair', 'unfair']),
  explanation: line(1000),
  captured: z.array(line(400)).max(8).default([]),
  missing: z
    .array(z.object({ excerpt: z.string(), note: z.string().trim().max(400).default('') }))
    .max(8)
    .default([]),
  distorted: z.array(line(400)).max(6).default([]),
});

export const createSteelmanHandler = (deps?: EndpointDeps) =>
  createEndpoint(
    {
      feature: 'steelman',
      tier: 'evaluator',
      request: steelmanRequestSchema,
      maxTokens: 1_200,
      temperature: 0.2,
      prepare: (request) =>
        prepared({
          messages: steelmanPrompt(request),
          output: rawSteelmanSchema,
          finish: (raw): RestatementJudgement => ({
            verdict: raw.verdict,
            explanation: raw.explanation,
            captured: raw.captured.slice(0, 5),
            missing: raw.missing
              .filter((m) => m.excerpt && excerptOccursIn(m.excerpt, request.argument.content))
              .map((m) => ({
                messageId: request.argument.id,
                excerpt: m.excerpt.trim().slice(0, 600),
                note: m.note,
              }))
              .slice(0, 5),
            distorted: raw.distorted.slice(0, 4),
          }),
          // Long restatements pass, so both branches can be exercised offline.
          mock: () => ({
            verdict:
              request.restatement.length >= 80 ? ('fair' as const) : ('partly_fair' as const),
            explanation: `${MOCK_LABEL} Judged by length only.`,
            captured: ['The conclusion'],
            missing:
              request.restatement.length >= 80
                ? []
                : [{ excerpt: opening(request.argument.content, 60), note: 'The opening reason.' }],
            distorted: [],
          }),
        }),
    },
    deps,
  );
