import { z } from 'zod';
import { LIMITS } from '../../domain/limits.js';
import {
  nextSpeaker,
  roundtableSynthesisRequestSchema,
  roundtableTurnRequestSchema,
  type RoundtableSynthesis,
  type RoundtableTurnRequest,
  type RoundtableTurnResponse,
} from '../../domain/roundtable.js';
import { getThinker } from '../../content/thinkers/index.js';
import { createEndpoint, prepared, type EndpointDeps } from '../endpoint.js';
import { ApiError } from '../errors.js';
import { excerptOccursIn } from '../evidence.js';
import { MOCK_LABEL, opening } from '../mock.js';
import { aliases, roundtableSynthesisPrompt, roundtableTurnPrompt } from '../prompts/roundtable.js';
import { retrievePassages } from '../retrieval.js';

function assertUsable(r: RoundtableTurnRequest): void {
  if (r.participants.some((p) => !getThinker(p.thinkerId))) {
    throw new ApiError('invalid_request', 'unknown thinker');
  }
  if (r.messages.reduce((n, m) => n + m.text.length, 0) > LIMITS.totalChars) {
    throw new ApiError('payload_too_large');
  }
}

const rawTurnSchema = z.object({
  message: z.string().trim().min(1).max(LIMITS.messageChars),
  respondsTo: z.string().nullish(),
  claims: z
    .array(
      z.object({
        text: z.string().trim().min(1).max(500),
        basis: z.enum(['documented', 'interpretation', 'speculation']),
        sourceIds: z.array(z.string()).default([]),
      }),
    )
    .max(6)
    .default([]),
  updates: z
    .array(z.object({ claimId: z.string(), status: z.enum(['challenged', 'agreed']) }))
    .max(12)
    .default([]),
});

/** One contribution from one participant. The server decides who, by rule. */
export const createRoundtableTurnHandler = (deps?: EndpointDeps) =>
  createEndpoint(
    {
      feature: 'roundtable-turn',
      tier: 'opponent',
      request: roundtableTurnRequestSchema,
      maxTokens: 1_100,
      temperature: 0.7,
      prepare(request) {
        assertUsable(request);
        const speakerId = nextSpeaker(request);
        const speaker = request.participants.find((p) => p.thinkerId === speakerId)!;
        const passages = retrievePassages({
          thinkerId: speakerId,
          text: [request.topic, ...request.messages.slice(-2).map((m) => m.text)].join(' '),
          limit: 3,
        });
        const supplied = new Set(passages.map((p) => p.source.id));
        const claimsByAlias = aliases('c', request.claims);

        return prepared({
          messages: roundtableTurnPrompt(request, speaker, getThinker(speakerId)!, passages),
          output: rawTurnSchema,
          finish(raw): RoundtableTurnResponse {
            const claims = raw.claims.slice(0, 2).map((c) => {
              const sourceIds = [...new Set(c.sourceIds)].filter((id) => supplied.has(id));
              return {
                text: c.text,
                sourceIds,
                basis:
                  c.basis === 'documented' && sourceIds.length === 0
                    ? ('interpretation' as const)
                    : c.basis,
              };
            });
            const answersSomeone =
              raw.respondsTo &&
              raw.respondsTo !== speakerId &&
              request.messages.some((m) => m.speakerId === raw.respondsTo);
            return {
              speakerId,
              message: raw.message,
              ...(answersSomeone ? { respondsTo: raw.respondsTo! } : {}),
              claims,
              // Nobody settles the status of their own claims.
              updates: raw.updates.flatMap((u) => {
                const claim = claimsByAlias.get(u.claimId);
                return claim && claim.speakerId !== speakerId
                  ? [{ claimId: claim.id, status: u.status }]
                  : [];
              }),
              sourceIds: [...new Set(claims.flatMap((c) => c.sourceIds))],
            };
          },
          mock: () => {
            const last = request.messages.findLast((m) => m.speakerId !== speakerId);
            const other = [...claimsByAlias].findLast(([, c]) => c.speakerId !== speakerId);
            return {
              message: `${MOCK_LABEL}\n\n${last ? `You say "${opening(last.text.replace(MOCK_LABEL, '').trim(), 60)}". I would ask what follows from that.` : 'Let me begin with what the question assumes.'}`,
              respondsTo: last?.speakerId ?? null,
              claims: [
                {
                  text: `Sample claim ${request.claims.length + 1}.`,
                  basis: 'interpretation' as const,
                  sourceIds: [],
                },
              ],
              updates: other ? [{ claimId: other[0], status: 'challenged' as const }] : [],
            };
          },
        });
      },
    },
    deps,
  );

const text = z.string().trim().min(1).max(600);
const rawPoint = z.object({ text, speakerIds: z.array(z.string()) });
const rawSynthesisSchema = z.object({
  summary: z.string().trim().min(1).max(2000),
  agreements: z.array(rawPoint).max(8).default([]),
  disagreements: z.array(rawPoint).max(8).default([]),
  definitions: z.array(text).max(8).default([]),
  strongest: z
    .array(z.object({ messageId: z.string(), excerpt: z.string() }))
    .max(10)
    .default([]),
  unanswered: z.array(text).max(8).default([]),
  mismatches: z.array(text).max(8).default([]),
});

export const createRoundtableSynthesisHandler = (deps?: EndpointDeps) =>
  createEndpoint(
    {
      feature: 'roundtable-synthesis',
      tier: 'evaluator',
      request: roundtableSynthesisRequestSchema,
      maxTokens: 2_000,
      temperature: 0.2,
      prepare(request) {
        assertUsable(request);
        const byAlias = aliases('m', request.messages);
        const spoke = new Set(
          request.messages.filter((m) => m.kind !== 'summary').map((m) => m.speakerId),
        );
        const points = (raw: z.output<typeof rawPoint>[]) =>
          raw
            .map((p) => ({
              text: p.text,
              speakerIds: [...new Set(p.speakerIds)].filter((id) => spoke.has(id)),
            }))
            .filter((p) => p.speakerIds.length >= 2)
            .slice(0, 5);

        return prepared({
          messages: roundtableSynthesisPrompt(request),
          output: rawSynthesisSchema,
          finish(raw): RoundtableSynthesis {
            const credited = new Set<string>();
            const strongest = raw.strongest.flatMap(({ messageId, excerpt }) => {
              const m = byAlias.get(messageId);
              if (m?.kind !== 'contribution' || credited.has(m.speakerId)) return [];
              if (!excerptOccursIn(excerpt, m.text)) return [];
              credited.add(m.speakerId);
              return [{ speakerId: m.speakerId, messageId: m.id, text: excerpt.trim() }];
            });
            return {
              summary: raw.summary,
              agreements: points(raw.agreements),
              disagreements: points(raw.disagreements),
              definitions: raw.definitions.slice(0, 5),
              strongest,
              unanswered: raw.unanswered.slice(0, 5),
              mismatches: raw.mismatches.slice(0, 5),
              throughMessageId: request.messages.at(-1)!.id,
              createdAt: Date.now(),
            };
          },
          mock: () => {
            const speakers = [...spoke].slice(0, 2);
            return {
              summary: `${MOCK_LABEL} The speakers have compared what the question assumes.`,
              agreements: [],
              disagreements: [{ text: `${MOCK_LABEL} A sample dispute.`, speakerIds: speakers }],
              definitions: [],
              strongest: [...byAlias]
                .filter(([, m]) => m.kind === 'contribution')
                .map(([messageId, m]) => ({ messageId, excerpt: opening(m.text, 80) })),
              unanswered: [`${MOCK_LABEL} A sample open question.`],
              mismatches: [],
            };
          },
        });
      },
    },
    deps,
  );
