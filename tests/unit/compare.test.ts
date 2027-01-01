import { describe, expect, it } from 'vitest';
import {
  lifetimes,
  mentions,
  overlaps,
  synthesise,
  type Side,
} from '../../components/compare/compare.js';
import { getThinker } from '../../content/thinkers/index.js';
import { getProfile } from '../../content/thinkers/profiles/index.js';

const side = (id: string): Side => ({ thinker: getThinker(id)!, profile: getProfile(id) });
const NOW = 2027;

describe('lifetimes', () => {
  it('says how far apart two people were, whichever is given first', () => {
    const expected =
      'They never lived at the same time. Confucius died about 9 years before Socrates was born.';
    expect(lifetimes(getThinker('socrates')!, getThinker('confucius')!, NOW)).toBe(expected);
    expect(lifetimes(getThinker('confucius')!, getThinker('socrates')!, NOW)).toBe(expected);
  });

  it('says how long lives overlapped, without claiming they met', () => {
    expect(lifetimes(getThinker('socrates')!, getThinker('plato')!, NOW)).toBe(
      'Their lives overlapped for about 29 years.',
    );
  });

  it('does not put fiction on a timeline', () => {
    expect(lifetimes(getThinker('sherlock')!, getThinker('darwin')!, NOW)).toContain(
      'Sherlock Holmes is a fictional character',
    );
  });
});

describe('synthesise and overlaps', () => {
  it('counts a subject as shared whether it is listed as a topic or a field', () => {
    const [subjects] = overlaps(side('socrates'), side('confucius'));
    expect(subjects?.shared).toContain('Ethics');
    expect([...subjects!.onlyA, ...subjects!.onlyB]).not.toContain('Ethics');
  });

  it('says when a profile is missing', () => {
    const bare: Side = { thinker: getThinker('plato')!, profile: undefined };
    expect(synthesise(side('socrates'), bare, NOW).at(-1)).toBe(
      'Plato has no full profile yet, so much of the table is empty on that side.',
    );
  });
});

describe('mentions', () => {
  it('finds entries using every word of a theme and invents nothing otherwise', () => {
    const profile = getProfile('socrates')!;
    expect(mentions(profile, 'Virtue').length).toBeGreaterThan(0);
    expect(mentions(profile, 'cryptocurrency')).toEqual([]);
    expect(mentions(profile, ' a ')).toEqual([]);
  });
});
