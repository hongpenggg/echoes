/** What the table view says about a roundtable. No React, so it can be tested alone. */
import { getThinker } from '../../content/thinkers/index.js';
import {
  summaryDue,
  type RoundtableMessage,
  type RoundtableSession,
  type SharedClaim,
} from '../../domain/roundtable.js';

export function speakerName(speakerId: string): string {
  if (speakerId === 'user') return 'You';
  if (speakerId === 'moderator') return 'Moderator';
  return getThinker(speakerId)?.name ?? 'Unknown figure';
}

export function nameList(ids: readonly string[]): string {
  const names = ids.map(speakerName);
  if (names.length < 2) return names.join('');
  return `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
}

export const CLAIM_STATUS: Record<SharedClaim['status'], string> = {
  open: 'Open',
  challenged: 'Challenged',
  agreed: 'Agreed',
};

export const CLAIM_BASIS: Record<SharedClaim['basis'], string> = {
  documented: 'Documented in a source',
  interpretation: 'Interpretation',
  speculation: 'Role-play',
};

/** The earlier message a contribution answers: the speaker's latest one before it. */
export function answeredMessage(
  messages: readonly RoundtableMessage[],
  message: RoundtableMessage,
): RoundtableMessage | undefined {
  if (!message.respondsTo) return undefined;
  const index = messages.indexOf(message);
  return messages.slice(0, index).findLast((m) => m.speakerId === message.respondsTo);
}

/** True when something was said after the last message the summary covers. */
export function synthesisIsStale(r: Pick<RoundtableSession, 'messages' | 'synthesis'>): boolean {
  if (!r.synthesis) return false;
  const through = r.messages.findIndex((m) => m.id === r.synthesis!.throughMessageId);
  return r.messages.slice(through + 1).some((m) => m.kind !== 'summary');
}

/** The participant the user addressed who has not answered yet. */
export function awaitedSpeaker(r: Pick<RoundtableSession, 'messages'>): string | undefined {
  const last = r.messages.at(-1);
  return last?.kind === 'intervention' ? last.addressedTo : undefined;
}

export type Retry = { kind: 'round'; turns?: number } | { kind: 'summary' };

/** Carries on from where a failed request stopped, without adding extra turns. */
export function retryPlan(r: Pick<RoundtableSession, 'messages'>, askedForSummary: boolean): Retry {
  if (summaryDue(r)) return { kind: 'round', turns: 0 };
  if (askedForSummary) return { kind: 'summary' };
  return awaitedSpeaker(r) ? { kind: 'round', turns: 1 } : { kind: 'round' };
}

export function challengeText(challenger: string, target: string, claim?: string): string {
  const about = claim ? `the claim that “${claim.replace(/[.\s]+$/, '')}”` : 'what they have said';
  return `${speakerName(challenger)}, please challenge ${speakerName(target)} on ${about}. Where do you think it fails?`;
}

export interface SourceUse {
  sourceId: string;
  claims: Array<{ speakerId: string; text: string }>;
}

/** Every source cited at the table, with the claims it was cited for. */
export function sourcesUsed(r: Pick<RoundtableSession, 'messages'>): SourceUse[] {
  const uses = new Map<string, SourceUse>();
  for (const m of r.messages) {
    for (const claim of m.claims ?? []) {
      for (const sourceId of claim.sourceIds) {
        const use = uses.get(sourceId) ?? { sourceId, claims: [] };
        use.claims.push({ speakerId: m.speakerId, text: claim.text });
        uses.set(sourceId, use);
      }
    }
  }
  return [...uses.values()];
}
