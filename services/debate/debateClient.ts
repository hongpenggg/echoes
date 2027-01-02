import {
  debateTurnResponseSchema,
  type DebateTurnRequest,
  type TranscriptRequest,
} from '../../domain/api.js';
import {
  argumentMapSchema,
  liveAnalysisSchema,
  restatementJudgementSchema,
  revisionFeedbackSchema,
  type RevisionObjective,
} from '../../domain/analysis.js';
import { debateEvaluationSchema } from '../../domain/evaluation.js';
import { LIMITS } from '../../domain/limits.js';
import {
  argumentMessages,
  positionLabel,
  type DebateMessage,
  type DebateSession,
} from '../../domain/session.js';
import { postJson } from '../apiClient.js';

const clip = (s: string, max: number) => (s.length > max ? s.slice(0, max) : s);

/**
 * Builds the request for the reply to `message`. The message is sent once, as
 * `latestUserMessage`; history holds only what came before it.
 */
export function buildTurnRequest(
  session: DebateSession,
  message: DebateMessage,
): DebateTurnRequest {
  const at = session.messages.findIndex((m) => m.id === message.id);
  const before = (at === -1 ? session.messages : session.messages.slice(0, at)).map((m) => ({
    role: m.role === 'user' ? ('user' as const) : ('assistant' as const),
    content: clip(m.text, m.role === 'user' ? LIMITS.messageChars : LIMITS.replyChars),
  }));
  // Keep whole user/reply pairs, newest first, until a limit is reached.
  let start = before.length;
  let chars = message.text.length;
  while (start >= 2 && before.length - start + 2 <= LIMITS.historyMessages) {
    const pair = before[start - 1]!.content.length + before[start - 2]!.content.length;
    if (chars + pair > LIMITS.totalChars) break;
    chars += pair;
    start -= 2;
  }
  return {
    sessionId: session.id,
    thinkerId: session.thinkerId,
    topic: session.topic,
    proposition: session.proposition,
    format: session.format,
    difficulty: session.difficulty,
    learningObjective: session.learningObjective,
    position: session.position,
    customPosition: session.customPosition,
    stageId: session.progress.stageId,
    sidesSwapped: session.progress.sidesSwapped,
    intent: message.intent ?? 'argue',
    history: before.slice(start),
    omittedMessages: start,
    latestUserMessage: message.text,
  };
}

/**
 * Transcript for evaluation. Requests such as "give me a hint" are left out, so
 * they cannot be scored as arguments.
 */
export function buildTranscriptRequest(
  session: DebateSession,
  lastMessages?: number,
): TranscriptRequest {
  const argued = new Set(argumentMessages(session).map((m) => m.id));
  const all = session.messages.filter((m) => m.role !== 'user' || argued.has(m.id));
  let start = all.length;
  let chars = 0;
  const limit = Math.min(lastMessages ?? LIMITS.transcriptMessages, LIMITS.transcriptMessages);
  // Requests for hints can push every argument out of a short window, so it
  // stretches back to the last one.
  const lastUser = all.findLastIndex((m) => m.role === 'user');
  while (start > 0 && (all.length - start < limit || start > lastUser)) {
    const size = all[start - 1]!.text.length;
    if (chars + size > LIMITS.totalChars) break;
    chars += size;
    start--;
  }
  const position = positionLabel(session);
  return {
    sessionId: session.id,
    topic: session.topic,
    ...(session.proposition ? { proposition: session.proposition } : {}),
    format: session.format,
    ...(position ? { position } : {}),
    messages: all.slice(start).map((m) => ({
      id: m.id,
      speaker: m.role,
      content: clip(m.text, LIMITS.replyChars),
      ...(m.sidesSwapped ? { sidesSwapped: true } : {}),
    })),
    truncated: start > 0,
  };
}

export const debateApi = {
  turn: (session: DebateSession, message: DebateMessage, signal?: AbortSignal) =>
    postJson('/api/debate', buildTurnRequest(session, message), debateTurnResponseSchema, signal),
  evaluate: (session: DebateSession, signal?: AbortSignal) =>
    postJson('/api/evaluate', buildTranscriptRequest(session), debateEvaluationSchema, signal),
  analyze: (session: DebateSession, signal?: AbortSignal) =>
    postJson('/api/analyze', buildTranscriptRequest(session, 8), liveAnalysisSchema, signal),
  argumentMap: (session: DebateSession, signal?: AbortSignal) =>
    postJson('/api/argument-map', buildTranscriptRequest(session), argumentMapSchema, signal),
  rewrite: (
    input: {
      topic: string;
      objective: RevisionObjective;
      context?: string;
      original: string;
      revision: string;
    },
    signal?: AbortSignal,
  ) => postJson('/api/rewrite', input, revisionFeedbackSchema, signal),
  steelman: (
    session: DebateSession,
    argument: DebateMessage,
    restatement: string,
    signal?: AbortSignal,
  ) =>
    postJson(
      '/api/steelman',
      {
        sessionId: session.id,
        topic: session.topic,
        argument: { id: argument.id, content: clip(argument.text, LIMITS.replyChars) },
        restatement,
      },
      restatementJudgementSchema,
      signal,
    ),
};
