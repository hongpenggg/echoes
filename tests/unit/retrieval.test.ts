import { describe, expect, it } from 'vitest';
import { PASSAGES, SOURCES } from '../../content/sources/index.js';
import { PROFILES } from '../../content/thinkers/profiles/index.js';
import { passageSchema, sourceRecordSchema, thinkerProfileSchema } from '../../domain/library.js';
import { THINKERS } from '../../content/thinkers/index.js';
import { DEBATE_TOPICS } from '../../content/topics.js';
import { retrievePassages } from '../../server/retrieval.js';

const search = (thinkerId: string, text: string) =>
  retrievePassages({ thinkerId, text }).map((p) => p.source.id);

describe('source registry', () => {
  const sources = new Map(SOURCES.map((s) => [s.id, s]));
  const thinkers = new Set(THINKERS.map((t) => t.id));

  it('matches its schemas, with every id used once', () => {
    for (const s of SOURCES) sourceRecordSchema.parse(s);
    for (const p of PASSAGES) passageSchema.parse(p);
    for (const p of PROFILES) thinkerProfileSchema.parse(p);
    expect(sources.size).toBe(SOURCES.length);
    expect(new Set(PASSAGES.map((p) => p.id)).size).toBe(PASSAGES.length);
  });

  it('only refers to sources and thinkers that exist', () => {
    const used = [
      ...PASSAGES.map((p) => p.sourceId),
      ...PROFILES.flatMap((p) => [
        ...p.sourceIds,
        ...p.biography.sourceIds,
        ...p.keyIdeas.flatMap((k) => k.sourceIds),
        ...p.criticisms.flatMap((c) => c.sourceIds),
      ]),
    ];
    expect(used.filter((id) => !sources.has(id))).toEqual([]);
    const people = [...PASSAGES, ...SOURCES].flatMap((x) => x.thinkerIds);
    expect(people.filter((id) => !thinkers.has(id))).toEqual([]);
  });

  it('quotes only works that may be quoted and can be checked', () => {
    for (const p of PASSAGES.filter((x) => x.kind === 'quote')) {
      const source = sources.get(p.sourceId)!;
      expect(source.rights, p.id).not.toBe('in_copyright');
      expect(source.textUrl, p.id).toBeDefined();
    }
  });
});

describe('retrieval', () => {
  it('returns passages by the thinker that bear on the question', () => {
    for (const [who, question, expected] of [
      ['machiavelli', 'Is it better for a ruler to be loved or feared?', /fear|love/],
      ['hobbes', 'What would life be like without any government or laws?', /./],
      ['socrates', 'Should I obey an unjust law?', /law|crito|obey|injust/],
    ] as const) {
      const found = search(who, question);
      expect(found.length, question).toBeGreaterThan(0);
      expect(found.join(' ')).toMatch(expected);
      const allowed = new Set(PASSAGES.filter((p) => p.thinkerIds.includes(who)).map((p) => p.id));
      expect(found.every((id) => allowed.has(id))).toBe(true);
    }
  });

  it('returns nothing when nothing is relevant', () => {
    expect(search('socrates', 'qwerty zxcvb')).toEqual([]);
    expect(search('nobody', 'justice')).toEqual([]);
  });
});

describe('figures in debate', () => {
  it('has passages for everyone', () => {
    for (const t of THINKERS) {
      expect(
        PASSAGES.some((p) => p.thinkerIds.includes(t.id)),
        t.id,
      ).toBe(true);
    }
  });

  it('finds passages for every curated topic', () => {
    const missed = DEBATE_TOPICS.filter(
      (t) => search(t.thinkerId, `${t.question} ${t.proposition}`).length === 0,
    );
    expect(missed.map((t) => t.id)).toEqual([]);
  });
});
