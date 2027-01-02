import { z } from 'zod';
import { transcriptRequestSchema, type TranscriptMessage } from '../../domain/api.js';
import {
  CRITERIA,
  criterionIdSchema,
  type DebateEvaluation,
  type Finding,
} from '../../domain/evaluation.js';
import { createEndpoint, prepared, type EndpointDeps } from '../endpoint.js';
import { ApiError } from '../errors.js';
import { TranscriptIndex } from '../evidence.js';
import { MOCK_LABEL, opening } from '../mock.js';
import { evaluationPrompt } from '../prompts/evaluator.js';

const rawEvidence = z
  .array(z.object({ messageId: z.string(), excerpt: z.string() }))
  .max(12)
  .default([]);
const rawFinding = z.object({ text: z.string().trim().min(1).max(1000), evidence: rawEvidence });
const rawEvaluationSchema = z.object({
  criteria: z
    .array(
      z.object({
        id: criterionIdSchema,
        // Out-of-range scores are rejected, not clamped: 9 out of 5 is not "very good".
        score: z.number().int().min(1).max(5).nullable(),
        summary: z.string().trim().min(1).max(800),
        evidence: rawEvidence,
        improvement: z.string().trim().max(800).default(''),
        confidence: z.enum(['low', 'medium', 'high']).optional().catch(undefined),
      }),
    )
    .min(1)
    .max(14),
  strongest: rawFinding.nullable().default(null),
  weakest: rawFinding.nullable().default(null),
  bestEngagement: rawFinding.nullable().default(null),
  unansweredObjection: rawFinding.nullable().default(null),
  assumptions: z.array(rawFinding).max(8).default([]),
  concessions: z.array(rawFinding).max(8).default([]),
  evidenceQuality: z.string().trim().max(800).default(''),
  nextSteps: z.array(z.string().trim().min(1).max(400)).min(1).max(6),
});

type Speaker = TranscriptMessage['speaker'];

export const createEvaluateHandler = (deps?: EndpointDeps) =>
  createEndpoint(
    {
      feature: 'evaluate',
      tier: 'evaluator',
      request: transcriptRequestSchema,
      maxTokens: 3_500,
      temperature: 0.2,
      prepare(request) {
        const index = new TranscriptIndex(request.messages);
        return prepared({
          messages: evaluationPrompt(request, index),
          output: rawEvaluationSchema,
          finish(raw): DebateEvaluation {
            const finding = (
              f: z.output<typeof rawFinding> | null,
              speakers: Speaker[],
            ): Finding | null => {
              if (!f) return null;
              const evidence = index.verify(f.evidence, speakers).slice(0, 4);
              // A finding nobody can check against the transcript is not shown.
              return evidence.length > 0 ? { text: f.text, evidence } : null;
            };
            const list = (items: z.output<typeof rawFinding>[]) =>
              items.flatMap((f) => finding(f, ['user']) ?? []).slice(0, 4);

            const byId = new Map(raw.criteria.map((c) => [c.id, c]));
            const criteria = CRITERIA.map(({ id }) => {
              const c = byId.get(id);
              if (!c) {
                return {
                  id,
                  score: null,
                  summary: 'The evaluator did not assess this.',
                  evidence: [],
                  improvement: '',
                };
              }
              const evidence = index.verify(c.evidence, ['user']).slice(0, 6);
              const unsupported = c.score !== null && evidence.length === 0;
              return {
                id,
                score: unsupported ? null : c.score,
                summary: unsupported
                  ? 'A score was suggested, but its quotes did not match your messages, so it is not shown.'
                  : c.summary,
                evidence,
                improvement: c.improvement,
                ...(c.confidence && !unsupported ? { confidence: c.confidence } : {}),
              };
            });
            // Every quote failing means the model was not reading this transcript.
            if (
              raw.criteria.some((c) => c.score !== null) &&
              criteria.every((c) => c.score === null)
            ) {
              throw new ApiError('invalid_output', 'no verifiable evidence');
            }
            return {
              criteria,
              strongest: finding(raw.strongest, ['user']),
              weakest: finding(raw.weakest, ['user']),
              bestEngagement: finding(raw.bestEngagement, ['user']),
              unansweredObjection: finding(raw.unansweredObjection, ['opponent']),
              assumptions: list(raw.assumptions),
              concessions: list(raw.concessions),
              evidenceQuality: raw.evidenceQuality,
              nextSteps: raw.nextSteps.slice(0, 3),
              truncated: request.truncated,
              evaluatedAt: Date.now(),
            };
          },
          mock() {
            const users = index.lines.filter((l) => l.speaker === 'user');
            const first = users[0]!;
            const ref = [{ messageId: first.id, excerpt: opening(first.text, 80) }];
            const opponent = index.lines.find((l) => l.speaker === 'opponent');
            return {
              criteria: CRITERIA.map(({ id }, i) => ({
                id,
                score: id === 'evidence' ? null : 2 + (i % 3),
                summary: `${MOCK_LABEL} Sample note on ${id}.`,
                evidence: id === 'evidence' ? [] : ref,
                improvement: 'Define your key term before you rely on it.',
                confidence: 'low' as const,
              })),
              strongest: { text: `${MOCK_LABEL} Your clearest point.`, evidence: ref },
              weakest: { text: `${MOCK_LABEL} Your least supported point.`, evidence: ref },
              bestEngagement: null,
              unansweredObjection: opponent
                ? {
                    text: `${MOCK_LABEL} This question was left open.`,
                    evidence: [{ messageId: opponent.id, excerpt: opening(opponent.text, 60) }],
                  }
                : null,
              assumptions: [{ text: `${MOCK_LABEL} A sample assumption.`, evidence: ref }],
              concessions: [],
              evidenceQuality: `${MOCK_LABEL} No factual claims were checked.`,
              nextSteps: ['Write a one-sentence definition of your key term.'],
            };
          },
        });
      },
    },
    deps,
  );
