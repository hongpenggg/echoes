import { describe, expect, it } from 'vitest';
import { fromDateInput, toDateInput } from '../../components/journey/dates.js';
import { hasPrefill, parseTags, prefillFrom } from '../../components/journey/journalDraft.js';
import { countText, trendText } from '../../components/journey/skillText.js';
import { summariseSkills, type SkillObservation } from '../../domain/learning.js';

const seen = (...scores: number[]): SkillObservation[] =>
  scores.map((score, i) => ({
    sessionId: `s${i}`,
    at: i,
    criterion: 'clarity',
    score,
    messageIds: ['m'],
  }));
const clarity = (...scores: number[]) => summariseSkills(seen(...scores))[0]!;

describe('skill wording', () => {
  it('names a trend only once there are enough debates', () => {
    expect(countText(1)).toBe('One assessed debate so far.');
    expect(trendText(clarity())).toBeUndefined();
    expect(trendText(clarity(1, 5))).toBe('A trend needs at least 3.');
    expect(trendText(clarity(1, 3, 5))).toMatch(/^Trend: higher/);
  });
});

describe('journal prefill', () => {
  it('reads links and ignores an unknown type', () => {
    const params = new URLSearchParams('type=nonsense&session=a&lesson=b');
    expect(hasPrefill(params)).toBe(true);
    expect(prefillFrom(params)).toMatchObject({
      type: 'idea',
      links: { sessionIds: ['a'], lessonIds: ['b'], thinkerIds: [] },
    });
    expect(hasPrefill(new URLSearchParams())).toBe(false);
  });

  it('turns typed text into distinct tags within the limits', () => {
    expect(parseTags(' ethics, , free will,ethics,')).toEqual(['ethics', 'free will']);
    expect(parseTags('abcdefghijklmnopqrstuvwxyz'.repeat(3))[0]).toHaveLength(40);
    expect(parseTags(Array.from({ length: 20 }, (_, i) => i).join(','))).toHaveLength(12);
  });
});

describe('revisit dates', () => {
  it('round-trips a date input as a local day', () => {
    expect(toDateInput(fromDateInput('2027-03-09')!)).toBe('2027-03-09');
    expect(fromDateInput('')).toBeUndefined();
    // What a browser reports halfway through typing 2027.
    expect(fromDateInput('0202-03-09')).toBeUndefined();
  });
});
