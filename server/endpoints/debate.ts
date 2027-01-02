import { z } from 'zod';
import { debateTurnRequestSchema, type DebateTurnResponse } from '../../domain/api.js';
import { canSend } from '../../domain/formats.js';
import { LIMITS } from '../../domain/limits.js';
import { getThinker } from '../../content/thinkers/index.js';
import { createEndpoint, prepared, type EndpointDeps } from '../endpoint.js';
import { ApiError } from '../errors.js';
import { MOCK_LABEL } from '../mock.js';
import { opponentSystemPrompt } from '../prompts/opponent.js';
import { retrievePassages } from '../retrieval.js';

const rawTurnSchema = z.object({
  message: z.string().trim().min(1).max(LIMITS.replyChars),
  claims: z
    .array(
      z.object({
        text: z.string().trim().min(1).max(500),
        basis: z.enum(['documented', 'interpretation', 'speculation']),
        sourceIds: z.array(z.string()).default([]),
      }),
    )
    .max(8)
    .default([]),
  unverifiedReferences: z.array(z.string().trim().min(1).max(300)).max(10).default([]),
});

export const createDebateHandler = (deps?: EndpointDeps) =>
  createEndpoint(
    {
      feature: 'debate',
      tier: 'opponent',
      request: debateTurnRequestSchema,
      maxTokens: 1_600,
      temperature: 0.7,
      prepare(request) {
        const thinker = getThinker(request.thinkerId);
        if (!thinker) throw new ApiError('invalid_request', 'unknown thinker');
        if (!canSend(request.format, request.stageId, request.intent)) {
          throw new ApiError('invalid_request', 'stage or intent');
        }
        // Restatements go to the coach, not to the opponent.
        if (request.intent === 'restate') throw new ApiError('invalid_request', 'restate');
        const total =
          request.latestUserMessage.length +
          request.history.reduce((n, m) => n + m.content.length, 0);
        if (total > LIMITS.totalChars) throw new ApiError('payload_too_large');

        const passages = retrievePassages({
          thinkerId: thinker.id,
          text: [request.topic, request.proposition, request.latestUserMessage]
            .filter(Boolean)
            .join(' '),
        });
        const bySourceId = new Map(passages.map((p) => [p.source.id, p.source]));

        return prepared({
          messages: [
            { role: 'system', content: opponentSystemPrompt(request, thinker, passages) },
            ...request.history,
            { role: 'user', content: request.latestUserMessage },
          ],
          output: rawTurnSchema,
          finish(raw): DebateTurnResponse {
            const claims = raw.claims.map((c) => {
              const sourceIds = [...new Set(c.sourceIds)].filter((id) => bySourceId.has(id));
              return {
                text: c.text,
                sourceIds,
                // Nothing counts as documented without a passage that was really supplied.
                basis:
                  c.basis === 'documented' && sourceIds.length === 0
                    ? ('interpretation' as const)
                    : c.basis,
              };
            });
            const cited = new Set(claims.flatMap((c) => c.sourceIds));
            return {
              message: raw.message,
              // Who is speaking follows from what was asked, not from the model.
              speaker: request.intent === 'synthesis' ? 'moderator' : 'opponent',
              claims,
              sources: [...cited].map((id) => bySourceId.get(id)!),
              unverifiedReferences: raw.unverifiedReferences,
            };
          },
          mock: () => ({
            message: `${MOCK_LABEL}\n\nYou say: "${request.latestUserMessage.slice(0, 80)}". What would have to be true for that to hold in every case?`,
            claims: [
              {
                text: 'A general claim has to survive its hardest case.',
                basis: 'interpretation' as const,
                sourceIds: passages[0] ? [passages[0].source.id] : [],
              },
            ],
            unverifiedReferences: [],
          }),
        });
      },
    },
    deps,
  );
