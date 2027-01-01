import { describe, expect, it } from 'vitest';
import {
  initialForm,
  matchThinkers,
  opponentId,
  surprise,
  toNewSession,
  validate,
  type SetupForm,
} from '../../components/arena/setup.js';
import { getThinker, THINKERS } from '../../content/thinkers/index.js';
import { LIMITS } from '../../domain/limits.js';

const known = (id: string) => Boolean(getThinker(id));
const form = (patch: Partial<SetupForm> = {}, query = ''): SetupForm => ({
  ...initialForm(new URLSearchParams(query), known),
  ...patch,
});

describe('initialForm', () => {
  it('preselects from the URL', () => {
    const f = form({}, 'topic=democracy&thinker=plato&format=oxford');
    expect(f).toMatchObject({ topicId: 'democracy', thinkerId: 'plato', format: 'oxford' });
  });

  it('ignores ids it does not know', () => {
    const f = form({}, 'topic=nope&thinker=nope&format=toString');
    expect(f).toMatchObject({ topicId: '', thinkerId: '', format: 'free' });
  });
});

describe('validate', () => {
  it('needs only a curated topic', () => {
    expect(validate(form({ topicId: 'democracy' }))).toEqual({});
    expect(opponentId(form({ topicId: 'democracy' }))).toBe('benjamin_franklin');
  });

  it('rejects a blank or oversized custom topic', () => {
    const blank = validate(form({ mode: 'custom', customTopic: '   ', thinkerId: 'plato' }));
    expect(blank.topic).toBeDefined();
    const long = 'x'.repeat(LIMITS.topicChars + 1);
    expect(validate(form({ mode: 'custom', customTopic: long })).topic).toBeDefined();
  });

  it('asks for an opponent on a custom topic', () => {
    expect(validate(form({ mode: 'custom', customTopic: 'Cats' })).opponent).toBeDefined();
  });

  it('requires a proposition and a side for Oxford', () => {
    const errors = validate(form({ topicId: 'democracy', proposition: ' ', format: 'oxford' }));
    expect(Object.keys(errors)).toEqual(['proposition', 'position']);
    const custom = form({ topicId: 'democracy', format: 'oxford', position: 'custom' });
    expect(validate(custom).position).toBeDefined();
  });

  it('requires text for a custom stance', () => {
    const f = form({ topicId: 'democracy', format: 'devils_advocate', position: 'custom' });
    expect(validate(f).customPosition).toBeDefined();
  });

  it('needs a claim to be for or against', () => {
    const f = form({ mode: 'custom', customTopic: 'Cats', thinkerId: 'plato', position: 'for' });
    expect(validate(f).proposition).toBeDefined();
  });
});

describe('toNewSession', () => {
  it('omits empty fields and positions the format does not use', () => {
    const f = form({
      mode: 'custom',
      customTopic: '  Cats  ',
      thinkerId: 'plato',
      format: 'socratic',
      position: 'for',
    });
    expect(toNewSession(f)).toStrictEqual({
      thinkerId: 'plato',
      topic: 'Cats',
      format: 'socratic',
      difficulty: 'standard',
    });
  });

  it('carries the curated proposition', () => {
    expect(toNewSession(form({ topicId: 'democracy' })).proposition).toMatch(/Democracy/);
  });
});

describe('matching', () => {
  it('matches whole tag words only', () => {
    const ids = matchThinkers('Is AI ethical for markets?', THINKERS).map((m) => m.thinker.id);
    expect(ids).toContain('turing');
    expect(ids).toContain('adam_smith');
    expect(matchThinkers('Rain in Spain', THINKERS)).toEqual([]);
    expect(matchThinkers('human rights', THINKERS).map((m) => m.thinker.id)).not.toContain('freud');
  });

  it('picks among the best matches and avoids the current opponent', () => {
    const matches = matchThinkers('war and leadership', THINKERS);
    const pick = surprise(matches, matches[0]!.thinker.id, () => 0);
    expect(pick?.tags).toHaveLength(2);
    expect(pick?.thinker.id).not.toBe(matches[0]!.thinker.id);
    expect(surprise([], '')).toBeUndefined();
  });
});
