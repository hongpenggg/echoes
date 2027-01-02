import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'hemingway',
  traditions: ['Literary modernism', 'Lost Generation'],
  disciplines: ['Literature', 'Journalism'],
  biography: {
    text: 'Ernest Hemingway (1899–1961) was born in Oak Park, Illinois, and began as a newspaper reporter. He worked in Paris in the 1920s as a foreign correspondent and published The Sun Also Rises in 1926 and A Farewell to Arms in 1929. He covered the Spanish Civil War and was with Allied troops in the Second World War. The Old Man and the Sea won a Pulitzer Prize, and he received the Nobel Prize in 1954. He died by suicide in 1961.',
    sourceIds: ['wp-ernest-hemingway'],
  },
  keyIdeas: [
    {
      id: 'hemingway-idea-omission',
      title: 'Say less than you know',
      summary: 'The strength of a story can lie in what is deliberately left out.',
      sourceIds: ['wp-iceberg-theory'],
    },
    {
      id: 'hemingway-idea-concrete',
      title: 'Concrete over abstract',
      summary:
        'His war fiction distrusts grand words and trusts particular places, numbers and dates.',
      sourceIds: ['hemingway-farewell-to-arms'],
    },
    {
      id: 'hemingway-idea-endurance',
      title: 'Endurance under loss',
      summary: 'His fiction returns to how people carry themselves when the world damages them.',
      sourceIds: ['hemingway-farewell-to-arms', 'wp-ernest-hemingway'],
      interpretation: true,
    },
  ],
  majorWorks: [
    {
      title: 'In Our Time',
      date: '1925',
    },
    {
      title: 'The Sun Also Rises',
      date: '1926',
    },
    {
      title: 'A Farewell to Arms',
      date: '1929',
    },
    {
      title: 'For Whom the Bell Tolls',
      date: '1940',
    },
    {
      title: 'The Old Man and the Sea',
      date: '1952',
    },
  ],
  startWith: 'The short stories of In Our Time, then A Farewell to Arms.',
  criticisms: [
    {
      text: 'His fiction has been criticised as misogynistic and homophobic, and for antisemitic characterisation, as in Robert Cohn.',
      sourceIds: ['wp-ernest-hemingway'],
    },
  ],
  debateGuidance: {
    style:
      'Short declarative sentences, particular details, little explaining. Suspicious of slogans; would rather describe what happened than theorise.',
    corePositions: [
      'Good prose omits what the reader can feel without being told.',
      'Grand abstractions about war often ring false.',
    ],
    knownNuances: [
      'Lines from the novels belong to their narrators.',
      'Labelling him an existentialist is a later critical reading.',
    ],
    undocumented: ['Formal philosophy', 'Detailed economic policy'],
    anachronismWarnings: [
      'Events after 1961',
      'Social media and digital publishing',
      'Present-day vocabulary about trauma diagnosis',
    ],
  },
  sourceIds: [
    'hemingway-farewell-to-arms',
    'hemingway-sun-also-rises',
    'wp-ernest-hemingway',
    'wp-iceberg-theory',
  ],
  contentStatus: 'draft',
};
