/**
 * Runs a debate: appends messages, asks the API for replies, and moves the
 * format's state machine. UI components call these functions and render the
 * stored session; they hold no debate logic of their own.
 */
import { useSyncExternalStore } from 'react';
import type { RestatementJudgement } from '../../domain/analysis.js';
import {
  advance,
  canSend,
  INTENT_MESSAGES,
  isComplete,
  type TurnIntent,
} from '../../domain/formats.js';
import { LIMITS } from '../../domain/limits.js';
import {
  argumentMessages,
  pendingUserMessage,
  type DebateMessage,
  type DebateSession,
} from '../../domain/session.js';
import { toRequestError, RequestError } from '../apiClient.js';
import { draftStore, getSession, setDraft, updateSession } from '../sessions.js';
import { debateApi } from './debateClient.js';

/**
 * Where the reply to a session's last message stands. Kept outside React so a
 * reply still arrives, and can be seen arriving, after the user changes page.
 */
export type TurnStatus = { state: 'waiting' } | { state: 'failed'; error: RequestError };
const statuses = new Map<string, TurnStatus>();
const statusListeners = new Set<() => void>();

function setStatus(sessionId: string, status: TurnStatus | undefined): void {
  if (status) statuses.set(sessionId, status);
  else statuses.delete(sessionId);
  statusListeners.forEach((l) => l());
}

export function useTurnStatus(sessionId: string): TurnStatus | undefined {
  return useSyncExternalStore(
    (listener) => {
      statusListeners.add(listener);
      return () => statusListeners.delete(listener);
    },
    () => statuses.get(sessionId),
  );
}

const isWaiting = (sessionId: string) => statuses.get(sessionId)?.state === 'waiting';

const newMessage = (fields: Omit<DebateMessage, 'id' | 'timestamp'>): DebateMessage => ({
  id: crypto.randomUUID(),
  timestamp: Date.now(),
  ...fields,
});

function requireSession(id: string): DebateSession {
  const session = getSession(id);
  if (!session) {
    throw new RequestError('invalid_request', 'This debate is no longer on this device.', false);
  }
  return session;
}

/**
 * Records the user's message, then asks for a reply. Rejects only when the
 * message cannot be accepted. If the request itself fails, the message stays in
 * the transcript, `useTurnStatus` reports it, and `retryReply` sends it again.
 */
export async function sendMessage(
  sessionId: string,
  text: string,
  intent: TurnIntent = 'argue',
): Promise<void> {
  const session = requireSession(sessionId);
  const content = (INTENT_MESSAGES[intent] ?? text).trim();
  if (!content) throw new RequestError('invalid_request', 'Write something first.', false);
  if (content.length > LIMITS.messageChars) {
    throw new RequestError(
      'invalid_request',
      `Keep messages under ${LIMITS.messageChars.toLocaleString('en')} characters.`,
      false,
    );
  }
  if (isWaiting(sessionId) || pendingUserMessage(session)) {
    throw new RequestError('invalid_request', 'Wait for the reply to your last message.', false);
  }
  if (session.status !== 'active' || !canSend(session.format, session.progress.stageId, intent)) {
    throw new RequestError('invalid_request', 'This round does not take that message.', false);
  }
  const message = newMessage({
    role: 'user',
    text: content,
    intent,
    stageId: session.progress.stageId,
  });
  updateSession(sessionId, (s) => ({ ...s, messages: [...s.messages, message] }));
  if (!INTENT_MESSAGES[intent]) setDraft(sessionId, '');
  await requestReply(sessionId, message);
}

export async function retryReply(sessionId: string): Promise<void> {
  const session = requireSession(sessionId);
  const message = pendingUserMessage(session);
  if (message && session.status === 'active') await requestReply(sessionId, message);
}

/** Takes an unanswered message back so it can be edited. Its text becomes the draft. */
export function withdrawPending(sessionId: string): void {
  const session = getSession(sessionId);
  const message = session && pendingUserMessage(session);
  if (!message || isWaiting(sessionId)) return;
  updateSession(sessionId, (s) => ({
    ...s,
    messages: s.messages.filter((m) => m.id !== message.id),
  }));
  setStatus(sessionId, undefined);
  if (!message.intent || !INTENT_MESSAGES[message.intent]) {
    // Keep anything typed while the message was waiting.
    const typed = draftStore.get()[sessionId]?.trim();
    setDraft(sessionId, typed ? `${message.text}\n\n${typed}` : message.text);
  }
}

async function requestReply(sessionId: string, message: DebateMessage): Promise<void> {
  if (isWaiting(sessionId)) return;
  setStatus(sessionId, { state: 'waiting' });
  try {
    const session = requireSession(sessionId);
    if (message.intent === 'restate') {
      await judgeRestatement(session, message);
      setStatus(sessionId, undefined);
      return;
    }
    const reply = await debateApi.turn(session, message);
    const answer = newMessage({
      role: reply.speaker,
      text: reply.message,
      stageId: message.stageId,
      claims: reply.claims,
      sourceIds: reply.sources.map((s) => s.id),
      unverifiedReferences: reply.unverifiedReferences,
    });
    updateSession(sessionId, (s) => {
      // The message may have been answered or withdrawn in another tab.
      if (s.messages.at(-1)?.id !== message.id) return s;
      return {
        ...s,
        messages: [...s.messages, answer],
        progress: advance(s.format, s.progress, {
          type: 'turn_completed',
          intent: message.intent ?? 'argue',
        }),
      };
    });
    setStatus(sessionId, undefined);
  } catch (e) {
    setStatus(sessionId, { state: 'failed', error: toRequestError(e) });
  }
}

/** The argument being restated is the reply to the user's "open" request. */
export function steelmanArgument(session: DebateSession): DebateMessage | undefined {
  const opened = session.messages.findIndex((m) => m.intent === 'open');
  return opened === -1 ? undefined : session.messages[opened + 1];
}

async function judgeRestatement(session: DebateSession, message: DebateMessage): Promise<void> {
  const argument = steelmanArgument(session);
  if (!argument) {
    throw new RequestError('invalid_request', 'There is no argument to restate yet.', false);
  }
  const judgement = await debateApi.steelman(session, argument, message.text);
  const answer = newMessage({
    role: 'moderator',
    text: coachText(judgement),
    stageId: message.stageId,
    judgement,
  });
  updateSession(session.id, (s) =>
    s.messages.at(-1)?.id !== message.id
      ? s
      : {
          ...s,
          messages: [...s.messages, answer],
          progress: advance(s.format, s.progress, {
            type: 'restatement_judged',
            fair: judgement.verdict === 'fair',
          }),
        },
  );
}

function coachText(j: RestatementJudgement): string {
  const lead = {
    fair: 'That is a fair restatement. You can rebut it now.',
    partly_fair: 'Nearly there. Something important is missing.',
    unfair: 'This does not represent the argument fairly yet.',
  }[j.verdict];
  return `${lead}\n\n${j.explanation}`;
}

export function swapSides(sessionId: string): void {
  updateSession(sessionId, (s) => ({
    ...s,
    progress: advance(s.format, s.progress, { type: 'swap_sides' }),
  }));
}

/** Only the user ends an open debate. A format ends one only after its last round. */
export function endDebate(sessionId: string): void {
  updateSession(sessionId, (s) => ({
    ...s,
    status: 'completed',
    completedAt: Date.now(),
    endedBy: isComplete(s.format, s.progress) ? 'format' : 'user',
  }));
  setDraft(sessionId, '');
}

export function reopenDebate(sessionId: string): void {
  updateSession(sessionId, ({ completedAt: _c, endedBy: _e, ...s }) => ({
    ...s,
    status: 'active',
  }));
}

/** Evaluation needs at least one argument that was met with a reply. */
export function canEvaluate(session: DebateSession): boolean {
  return argumentMessages(session).length > 0 && session.messages.some((m) => m.role !== 'user');
}

export async function evaluateSession(sessionId: string, signal?: AbortSignal): Promise<void> {
  // Stamped with this device's clock, like the messages it is compared with.
  const evaluatedAt = Date.now();
  const evaluation = await debateApi.evaluate(requireSession(sessionId), signal);
  updateSession(sessionId, (s) => ({ ...s, evaluation: { ...evaluation, evaluatedAt } }));
}

export async function analyzeSession(sessionId: string, signal?: AbortSignal): Promise<void> {
  const createdAt = Date.now();
  const analysis = await debateApi.analyze(requireSession(sessionId), signal);
  updateSession(sessionId, (s) => ({ ...s, analysis: { ...analysis, createdAt } }));
}

export async function mapSession(sessionId: string, signal?: AbortSignal): Promise<void> {
  // Stamped with this device's clock, like the messages it is compared with.
  const updatedAt = Date.now();
  const map = await debateApi.argumentMap(requireSession(sessionId), signal);
  updateSession(sessionId, (s) => ({
    ...s,
    argumentMap: { ...map, updatedAt, version: (s.argumentMap?.version ?? 0) + 1 },
  }));
}
