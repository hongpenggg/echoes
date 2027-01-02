/** Records used only by the connections map. */
import type { Passage, SourceRecord } from '../../domain/library.js';

export const SOURCES: readonly SourceRecord[] = [
  {
    id: 'wp-second-sex',
    title: 'The Second Sex',
    author: 'Wikipedia contributors',
    sourceType: 'reference',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/The_Second_Sex',
    rights: 'open_licence',
    rightsNote: 'CC BY-SA. Summarised in our own words.',
    thinkerIds: ['simone_de_beauvoir', 'freud'],
    reviewedAt: '2027-01-01',
  },
];

export const PASSAGES: readonly Passage[] = [];
