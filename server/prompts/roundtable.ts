import { getThinker } from '../../content/thinkers/index.js';
import {
  ROUNDTABLE_ROLES,
  type Participant,
  type RoundtableRole,
  type RoundtableStyle,
  type RoundtableTurnRequest,
} from '../../domain/roundtable.js';
import type { ThinkerSummary } from '../../domain/thinkers.js';
import type { RetrievedPassage } from '../retrieval.js';
import { personaSection, sourcesSection } from './persona.js';
import { JSON_RULE, PLAIN_STYLE, untrusted, UNTRUSTED_RULE } from './shared.js';

const STYLE: Record<RoundtableStyle, string> = {
  exploratory: 'Exploratory: build on what others said and look for what is at stake.',
  structured: 'Structured: if you have not spoken, state your view. After that, answer one person.',
  adversarial: 'Adversarial but civil: press hard on the weakest claim on the table.',
};

const ROLE: Record<RoundtableRole, string> = {
  open: 'You take part as yourself.',
  advocate: 'You were asked to make the case for the topic as stated.',
  critic: 'You were asked to test the claims others make.',
  mediator: 'You were asked to look for common ground, and to name where it runs out.',
  specialist: 'You were asked to keep to the field you know best.',
};

/** Short ids are easier for a model to copy correctly than UUIDs. */
export const aliases = <T extends { id: string }>(prefix: string, items: readonly T[]) =>
  new Map(items.map((item, i) => [`${prefix}${i + 1}`, item]));

const speakerName = (id: string) =>
  id === 'user' ? 'The user' : id === 'moderator' ? 'Moderator' : (getThinker(id)?.name ?? id);

function discussion(r: RoundtableTurnRequest): string {
  const messages = [...aliases('m', r.messages)].map(([id, m]) => ({
    id,
    speakerId: m.speakerId,
    speaker: speakerName(m.speakerId),
    ...(m.addressedTo ? { askedTo: m.addressedTo } : {}),
    text: m.text,
  }));
  return untrusted('discussion', messages);
}

const setting = (r: RoundtableTurnRequest) =>
  untrusted('settings', {
    topic: r.topic,
    learningGoal: r.learningObjective,
    participants: r.participants.map((p) => ({
      id: p.thinkerId,
      name: speakerName(p.thinkerId),
      role: ROUNDTABLE_ROLES[p.role],
    })),
  });

export function roundtableTurnPrompt(
  r: RoundtableTurnRequest,
  speaker: Participant,
  thinker: ThinkerSummary,
  passages: readonly RetrievedPassage[],
) {
  const claims = [...aliases('c', r.claims)].map(([id, c]) => ({
    id,
    speakerId: c.speakerId,
    status: c.status,
    text: c.text,
  }));
  const last = r.messages.at(-1);
  const asked =
    last?.kind === 'intervention'
      ? 'The user has just spoken. Deal with what they said before anything else.'
      : '';
  const system = [
    personaSection(thinker),
    `You are at a roundtable with the participants listed in the settings. Everyone at the table can hear everyone, whatever century they lived in. You do not know the later participants' work beyond what is said here, so answer what they say at this table.`,
    STYLE[r.style],
    ROLE[speaker.role],
    speaker.stance
      ? `The user also asked you to take a perspective. It is a deliberate counterfactual exercise, so say once, briefly, if it departs from your documented views.\n${untrusted('perspective', speaker.stance)}`
      : '',
    `Write one contribution of 60 to 120 words.
- Answer one specific claim or question and name whose it is, unless nobody has spoken yet.
- Add something new. Do not repeat a claim already on the table, including your own.
- Speak only for yourself. Never write another participant's or the user's words.
- Do not sum up the discussion and do not declare a winner.
${asked}`,
    sourcesSection(passages),
    UNTRUSTED_RULE,
    `${JSON_RULE} Use exactly this shape:
{
  "message": "your contribution, as plain text",
  "respondsTo": "id of the participant you answer, or \\"user\\", or null",
  "claims": [{"text": "a claim you make", "basis": "documented" | "interpretation" | "speculation", "sourceIds": ["id"]}],
  "updates": [{"claimId": "c1", "status": "challenged" | "agreed"}]
}
List at most 2 claims. "updates" holds only other people's claims that this contribution directly challenges or accepts.`,
  ];
  return [
    { role: 'system' as const, content: system.filter(Boolean).join('\n\n') },
    {
      role: 'user' as const,
      content: `${setting(r)}\n\nClaims on the table:\n${untrusted('claims', claims)}\n\nDiscussion so far:\n${discussion(r)}\n\nGive ${thinker.name}'s next contribution.`,
    },
  ];
}

export function roundtableSynthesisPrompt(r: RoundtableTurnRequest) {
  return [
    {
      role: 'system' as const,
      content: [
        'You are the neutral moderator of a simulated roundtable between historical or fictional figures and a user. Summarise only what was said. Take no side, name no winner, and add no arguments of your own.',
        PLAIN_STYLE,
        UNTRUSTED_RULE,
        `${JSON_RULE} Use exactly this shape:
{
  "summary": "80 to 140 words: where the discussion stands and what it turns on",
  "agreements": [{"text": "...", "speakerIds": ["id", "id"]}],
  "disagreements": [{"text": "what exactly is disputed", "speakerIds": ["id", "id"]}],
  "definitions": ["a term the speakers use differently, and how"],
  "strongest": [{"messageId": "m1", "excerpt": "words copied exactly from that message"}],
  "unanswered": ["a question nobody has answered"],
  "mismatches": ["where a figure's time limits what they could know about this topic"]
}
Use participant ids, or "user". Agreement and disagreement need at least two speakers. Give at most one strongest excerpt for each participant. Leave a list empty when nothing fits.`,
      ].join('\n\n'),
    },
    { role: 'user' as const, content: `${setting(r)}\n\nDiscussion:\n${discussion(r)}` },
  ];
}
