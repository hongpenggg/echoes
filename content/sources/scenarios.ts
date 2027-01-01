/** Records used only by the historical simulations in content/scenarios. */
import type { Passage, SourceRecord } from '../../domain/library.js';

const wikipedia = (id: string, title: string, page: string): SourceRecord => ({
  id,
  title,
  author: 'Wikipedia contributors',
  sourceType: 'reference',
  publisher: 'Wikipedia',
  url: `https://en.wikipedia.org/wiki/${page}`,
  rights: 'open_licence',
  rightsNote: 'Creative Commons Attribution-ShareAlike',
  thinkerIds: [],
  reviewedAt: '2027-01-01',
});

export const SOURCES: readonly SourceRecord[] = [
  {
    id: 'thucydides-peloponnesian-war-crawley',
    title: 'The History of the Peloponnesian War',
    author: 'Thucydides',
    translator: 'Richard Crawley',
    originalDate: 'Late 5th century BCE',
    edition: 'Project Gutenberg eBook 7142',
    sourceType: 'primary',
    publisher: 'Project Gutenberg',
    url: 'https://www.gutenberg.org/ebooks/7142',
    textUrl: 'https://www.gutenberg.org/cache/epub/7142/pg7142.txt',
    rights: 'public_domain',
    thinkerIds: [],
    reviewedAt: '2027-01-01',
  },
  wikipedia('wp-mytilenean-revolt', 'Mytilenean revolt', 'Mytilenean_revolt'),
  wikipedia('wp-ecclesia-ancient-greece', 'Ecclesia (ancient Greece)', 'Ecclesia_(ancient_Greece)'),
  {
    id: 'szilard-petition-1945',
    title: 'A Petition to the President of the United States',
    author: 'Leo Szilard and co-signers',
    originalDate: '17 July 1945',
    sourceType: 'primary',
    publisher: 'Wikisource',
    url: 'https://en.wikisource.org/wiki/A_Petition_to_the_President_of_the_United_States',
    textUrl: 'https://en.wikisource.org/wiki/A_Petition_to_the_President_of_the_United_States',
    rights: 'public_domain',
    rightsNote:
      'Published in the United States without a copyright notice, according to Wikisource',
    thinkerIds: [],
    reviewedAt: '2027-01-01',
  },
  wikipedia('wp-szilard-petition', 'Szilárd petition', 'Szil%C3%A1rd_petition'),
  wikipedia('wp-franck-report', 'Franck Report', 'Franck_Report'),
  wikipedia('wp-interim-committee', 'Interim Committee', 'Interim_Committee'),
  wikipedia('wp-metallurgical-laboratory', 'Metallurgical Laboratory', 'Metallurgical_Laboratory'),
  wikipedia(
    'wp-atomic-bombings',
    'Atomic bombings of Hiroshima and Nagasaki',
    'Atomic_bombings_of_Hiroshima_and_Nagasaki',
  ),
  wikipedia('wp-potsdam-declaration', 'Potsdam Declaration', 'Potsdam_Declaration'),
];

/* Empty on purpose: a passage must belong to a thinker, and none of these texts does. */
export const PASSAGES: readonly Passage[] = [];
