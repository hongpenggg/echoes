import { describe, expect, it } from 'vitest';
import { THINKERS, getThinker } from '../../content/thinkers/index.js';
import { getProfile } from '../../content/thinkers/profiles/index.js';
import { DEBATE_TOPICS, OPENING_QUESTIONS, debateTopicSchema } from '../../content/topics.js';
import { thinkerSummarySchema } from '../../domain/thinkers.js';

/** Saved debates from the first release refer to these ids. */
const LEGACY_IDS = [
  'socrates',
  'plato',
  'caesar',
  'dante',
  'confucius',
  'rbg',
  'kant',
  'shakespeare',
  'nietzsche',
  'victor_hugo',
  'hemingway',
  'einstein',
  'freud',
  'jung',
  'napoleon',
  'fdr',
  'adam_smith',
  'benjamin_franklin',
  'turing',
  'sun_tzu',
  'oscar_wilde',
  'mark_twain',
  'voltaire',
  'churchill',
  'darwin',
  'marie_curie',
  'ada_lovelace',
  'feynman',
  'karl_marx',
  'simone_de_beauvoir',
  'machiavelli',
  'richelieu',
  'hobbes',
  'rumi',
  'ibn_sina',
  'sherlock',
  'tyrion',
  'tywin',
  'daenerys',
  'varys',
];

const unique = (values: string[]) => new Set(values).size === values.length;

describe('thinkers', () => {
  it('keeps all 40 legacy ids', () => {
    expect(LEGACY_IDS).toHaveLength(40);
    expect(LEGACY_IDS.filter((id) => !getThinker(id))).toEqual([]);
  });

  it.each(THINKERS.map((t) => [t.id, t] as const))('%s is a valid record', (id, t) => {
    expect(thinkerSummarySchema.strict().safeParse(t).error?.issues).toBeUndefined();
    expect(getProfile(id)?.debateGuidance.style).toBeTruthy();
    if (t.category === 'fictional_character') {
      expect(t.fictionalOrigin).toBeTruthy();
      expect(t.birthYear).toBeNull();
      expect(t.deathYear).toBeNull();
    }
    if (t.birthYear !== null && t.deathYear !== null) {
      expect(t.deathYear).toBeGreaterThan(t.birthYear);
    }
  });

  it('has unique ids and slugs', () => {
    expect(unique(THINKERS.map((t) => t.id))).toBe(true);
    expect(unique(THINKERS.map((t) => t.slug))).toBe(true);
  });

  it('points every topic and opening question at a real thinker', () => {
    expect(unique(DEBATE_TOPICS.map((t) => t.id))).toBe(true);
    for (const t of DEBATE_TOPICS) expect(debateTopicSchema.safeParse(t).success).toBe(true);
    const ids = [...DEBATE_TOPICS, ...OPENING_QUESTIONS].map((t) => t.thinkerId);
    expect(ids.filter((id) => !getThinker(id))).toEqual([]);
  });
});
