import type { EvidenceRef } from '../domain/evaluation.js';
import type { TranscriptMessage } from '../domain/api.js';

const normalise = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[\u2018\u2019\u201c\u201d"'`*_]/g, '')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();

const WORD = /[\p{L}\p{N}]/u;
/** Scripts written without spaces have no word boundaries to respect. */
const UNSPACED = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}]/u;
const splitsWord = (a: string | undefined, b: string | undefined) =>
  a !== undefined && b !== undefined && WORD.test(a) && WORD.test(b) && !UNSPACED.test(a + b);

/** Finds whole words only, so "able to vote" is not found in "unable to vote". */
function findPhrase(haystack: string, phrase: string, from: number): number {
  for (let at = haystack.indexOf(phrase, from); at !== -1; at = haystack.indexOf(phrase, at + 1)) {
    const end = at + phrase.length;
    if (!splitsWord(haystack[at - 1], phrase[0]) && !splitsWord(phrase.at(-1), haystack[end])) {
      return at;
    }
  }
  return -1;
}

const trimPunctuation = (s: string) => s.replace(/^[\s.,;:!?()-]+|[\s.,;:!?()-]+$/g, '');

/**
 * True when every part of the excerpt (split on ellipses) occurs in order in
 * the text. A word or two proves nothing, unless that is the whole message.
 */
export function excerptOccursIn(excerpt: string, text: string): boolean {
  const haystack = normalise(text);
  const parts = excerpt
    .split(/\.{3}|\u2026/)
    .map((p) => trimPunctuation(normalise(p)))
    .filter(Boolean);
  const joined = parts.join(' ');
  if (!joined) return false;
  const enough = UNSPACED.test(joined) ? joined.length >= 4 : joined.split(' ').length >= 3;
  if (!enough && joined !== trimPunctuation(haystack)) return false;
  let from = 0;
  for (const part of parts) {
    const at = findPhrase(haystack, part, from);
    if (at === -1) return false;
    from = at + part.length;
  }
  return true;
}

/** Short aliases (m1, m2, ...) keep long ids out of prompts and are easier to copy correctly. */
export class TranscriptIndex {
  readonly lines: Array<{ id: string; speaker: string; side?: string; text: string }>;
  private readonly byAlias = new Map<string, TranscriptMessage>();

  constructor(readonly messages: readonly TranscriptMessage[]) {
    this.lines = messages.map((m, i) => {
      const alias = `m${i + 1}`;
      this.byAlias.set(alias, m);
      return {
        id: alias,
        speaker: m.speaker,
        ...(m.sidesSwapped ? { side: 'opposite of userPosition' } : {}),
        text: m.content,
      };
    });
  }

  resolve(alias: string): TranscriptMessage | undefined {
    return this.byAlias.get(alias.trim().toLowerCase());
  }

  /** Keeps only references whose excerpt really occurs in the cited message. */
  verify(
    refs: ReadonlyArray<{ messageId: string; excerpt: string }>,
    speakers?: ReadonlyArray<TranscriptMessage['speaker']>,
  ): EvidenceRef[] {
    return refs.flatMap((ref) => {
      const message = this.resolve(ref.messageId);
      if (!message || (speakers && !speakers.includes(message.speaker))) return [];
      if (!excerptOccursIn(ref.excerpt, message.content)) return [];
      return [{ messageId: message.id, excerpt: ref.excerpt.trim().slice(0, 600) }];
    });
  }
}
