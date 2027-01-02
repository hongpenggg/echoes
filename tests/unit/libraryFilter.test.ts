import { describe, expect, it } from 'vitest';
import { LIBRARY } from '../../components/library/entries.js';
import {
  axisPercent,
  facetOptions,
  filterThinkers,
  NO_FILTERS,
  splitForTimeline,
  type LibraryFilters,
} from '../../components/library/filter.js';
import { startingQuestions } from '../../components/library/profile.js';
import { THINKERS } from '../../content/thinkers/index.js';

const find = (patch: Partial<LibraryFilters>) =>
  filterThinkers(LIBRARY, { ...NO_FILTERS, ...patch }).map((t) => t.id);

describe('filterThinkers', () => {
  it('returns everyone without filters', () => {
    expect(find({})).toHaveLength(THINKERS.length);
  });

  it('searches name, title, era, region and origin, ignoring accents', () => {
    expect(find({ query: 'niccolo' })).toEqual(['machiavelli']);
    expect(find({ query: 'ancient china' })).toContain('confucius');
    expect(find({ query: 'prussia' })).toEqual(['kant']);
    expect(find({ query: 'conan doyle' })).toEqual(['sherlock']);
  });

  it('searches what profiles add: traditions and works', () => {
    expect(find({ query: 'stoic' })).toEqual([]);
    expect(find({ query: 'sufism' })).toEqual(['rumi']);
    expect(find({ query: 'sign of the four' })).toEqual(['sherlock']);
  });

  it('combines filters', () => {
    expect(find({ category: 'fictional_character', topic: 'Justice' })).toEqual(['daenerys']);
    expect(find({ discipline: 'Detection', era: 'Victorian Fiction' })).toEqual(['sherlock']);
    expect(find({ tradition: 'Platonism' })).toEqual(['plato']);
  });

  it('splits shared regions', () => {
    expect(find({ region: 'England' })).toContain('karl_marx');
  });

  it('counts each choice against the other filters and keeps the selected one', () => {
    const eras = facetOptions(LIBRARY, { ...NO_FILTERS, discipline: 'Detection' }, 'era');
    expect(eras).toEqual([{ value: 'Victorian Fiction', count: 1 }]);
    const none = facetOptions(LIBRARY, { ...NO_FILTERS, query: 'zzzz', era: 'Gilded Age' }, 'era');
    expect(none).toEqual([{ value: 'Gilded Age', count: 0 }]);
  });
});

describe('timeline', () => {
  it('orders by birth and keeps fiction apart', () => {
    const { dated, undated } = splitForTimeline(THINKERS);
    expect(dated[0]?.id).toBe('confucius');
    expect(undated.every((t) => t.category !== 'historical_person')).toBe(true);
    expect(dated.length + undated.length).toBe(THINKERS.length);
  });

  it('places years on the axis and clamps them', () => {
    expect(axisPercent(-600, 2000)).toBe(0);
    expect(axisPercent(700, 2000)).toBe(50);
    expect(axisPercent(3000, 2000)).toBe(100);
  });
});

describe('startingQuestions', () => {
  it('prefers the opening question over a topic that suits the figure poorly', () => {
    const socrates = startingQuestions('socrates');
    expect(socrates.map((q) => q.text)).toEqual(['What is justice?']);
  });

  it('lists curated topics for others and nothing for figures without any', () => {
    expect(startingQuestions('turing')[0]?.to).toBe('/arena?topic=ai-minds&thinker=turing');
    expect(startingQuestions('varys')).toEqual([]);
  });
});
