import type { Passage, SourceRecord } from '../domain/library.js';
import type { SourceReference } from '../domain/sources.js';
import { PASSAGES, getSource } from '../content/sources/index.js';

export interface RetrievedPassage {
  /** `source.id` is the passage id, which is what the model cites. */
  source: SourceReference;
  /** `quote` is exact text from the edition; `summary` is an editorial paraphrase. */
  kind: 'quote' | 'summary';
  text: string;
}

const STOPWORDS = new Set(
  `a about above after again all also always am an and any are as at be because been before being but by can cannot could did do does doing down each even ever every few for from get give had has have having he her here him his how i if in into is it its just know like made make many may me might more most much must my need no nor not now of off on one only or other our out over own people person really same say says she should so some such than that the their them then there these they thing things think this those through to too under up us use very want was way we well were what when where which while who why will with without would yes you your`.split(
    ' ',
  ),
);

/** Light stemming: enough to match "punish" with "punishment" and "laws" with "law". */
function stem(word: string): string {
  const w = word
    .replace(/(?:ments?|ness|ings?|edly|ed|ly)$/, '')
    .replace(/ies$/, 'y')
    .replace(/(?<!s)s$/, '')
    .replace(/e$/, '');
  return w.length >= 3 ? w : word;
}

export function tokenise(text: string): string[] {
  return (
    text
      .toLowerCase()
      .normalize('NFKD')
      .match(/[a-z]{2,}/g) ?? []
  )
    .filter((w) => !STOPWORDS.has(w))
    .map(stem);
}

interface IndexedPassage {
  passage: Passage;
  source: SourceRecord;
  terms: Map<string, number>;
  length: number;
}

const INDEX: IndexedPassage[] = PASSAGES.flatMap((passage) => {
  const source = getSource(passage.sourceId);
  if (!source) return [];
  const terms = new Map<string, number>();
  // Concepts are written to match what people type, so they weigh more than body text.
  const add = (text: string, weight: number) => {
    for (const t of tokenise(text)) terms.set(t, (terms.get(t) ?? 0) + weight);
  };
  add(passage.text, 1);
  add(passage.concepts.join(' '), 3);
  add(source.title, 1);
  return [{ passage, source, terms, length: [...terms.values()].reduce((a, b) => a + b, 0) }];
});

const AVERAGE_LENGTH = INDEX.reduce((n, d) => n + d.length, 0) / Math.max(INDEX.length, 1);
const DOCUMENT_FREQUENCY = new Map<string, number>();
for (const d of INDEX) {
  for (const t of d.terms.keys()) DOCUMENT_FREQUENCY.set(t, (DOCUMENT_FREQUENCY.get(t) ?? 0) + 1);
}

/** BM25 over the curated corpus. Small enough that a search service would add nothing. */
function score(d: IndexedPassage, query: ReadonlySet<string>): number {
  const k = 1.4;
  const b = 0.6;
  let total = 0;
  for (const term of query) {
    const tf = d.terms.get(term);
    if (!tf) continue;
    const df = DOCUMENT_FREQUENCY.get(term)!;
    const idf = Math.log(1 + (INDEX.length - df + 0.5) / (df + 0.5));
    total += (idf * tf * (k + 1)) / (tf + k * (1 - b + (b * d.length) / AVERAGE_LENGTH));
  }
  return total;
}

export function toReference(passage: Passage, source: SourceRecord): SourceReference {
  return {
    id: passage.id,
    title: source.title,
    author: source.author,
    work: source.title,
    sourceType: source.sourceType,
    url: source.url,
    publisher: source.publisher,
    locator: passage.locator,
    excerpt: passage.text,
    verificationStatus: 'verified',
  };
}

const MIN_SCORE = 1.2;

/** Passages by this thinker that bear on the text, best first. Often none, and that is fine. */
export function retrievePassages(query: {
  thinkerId: string;
  text: string;
  limit?: number;
}): RetrievedPassage[] {
  const terms = new Set(tokenise(query.text));
  return INDEX.filter((d) => d.passage.thinkerIds.includes(query.thinkerId))
    .map((d) => ({ d, score: score(d, terms) }))
    .filter((r) => r.score >= MIN_SCORE)
    .sort((a, b) => b.score - a.score)
    .slice(0, query.limit ?? 4)
    .map(({ d }) => ({
      source: toReference(d.passage, d.source),
      kind: d.passage.kind,
      text: d.passage.context ? `[${d.passage.context}] ${d.passage.text}` : d.passage.text,
    }));
}
