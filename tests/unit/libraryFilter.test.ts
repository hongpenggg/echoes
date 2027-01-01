import { describe, expect, it } from 'vitest';
import {
  allTopics,
  axisPercent,
  filterThinkers,
  splitForTimeline,
  type LibraryFilters,
} from '../../components/library/filter.js';
import { THINKERS } from '../../content/thinkers/index.js';

const find = (patch: Partial<LibraryFilters>) =>
  filterThinkers(THINKERS, { query: '', category: '', topic: '', ...patch }).map((t) => t.id);

describe('filterThinkers', () => {
  it('returns everyone without filters', () => {
    expect(find({})).toHaveLength(THINKERS.length);
  });

  it('searches name, title, era, region and work, ignoring accents', () => {
    expect(find({ query: 'niccolo' })).toEqual(['machiavelli']);
    expect(find({ query: 'ancient china' })).toContain('confucius');
    expect(find({ query: 'prussia' })).toEqual(['kant']);
    expect(find({ query: 'conan doyle' })).toEqual(['sherlock']);
  });

  it('combines category and topic', () => {
    const ids = find({ category: 'fictional_character', topic: 'Justice' });
    expect(ids).toEqual(['daenerys']);
  });

  it('can find nobody', () => {
    expect(find({ query: 'zzzz' })).toEqual([]);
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

  it('lists each topic once', () => {
    const topics = allTopics(THINKERS);
    expect(new Set(topics).size).toBe(topics.length);
  });
});
