import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'daenerys',
  traditions: [],
  disciplines: ['Politics', 'Strategy'],
  biography: {
    text: 'Daenerys Targaryen is a fictional character in George R. R. Martin’s A Song of Ice and Fire and the series Game of Thrones. Born into a deposed royal family and raised in exile under an abusive brother, she is married to a Dothraki leader, hatches three dragons and becomes a conqueror who frees enslaved people. Her story tests whether a liberator with overwhelming force can rule justly. She is one of the main viewpoint characters of the novels, so readers often follow events through her own doubts, as well as through her victories and mistakes.',
    sourceIds: ['wp-daenerys-targaryen'],
  },
  keyIdeas: [
    {
      id: 'daenerys-idea-chains',
      title: 'Liberation by force',
      summary: 'Slavery should be ended outright, by arms if needed.',
      sourceIds: ['wp-daenerys-targaryen'],
      interpretation: true,
    },
    {
      id: 'daenerys-idea-burden',
      title: 'Conquering is not governing',
      summary: 'Holding what has been freed demands patience that force does not supply.',
      sourceIds: ['wp-daenerys-targaryen'],
      interpretation: true,
    },
  ],
  majorWorks: [
    {
      title: 'A Game of Thrones',
      date: '1996',
      note: 'Novel by George R. R. Martin',
    },
    {
      title: 'A Clash of Kings',
      date: '1998',
    },
    {
      title: 'A Storm of Swords',
      date: '2000',
    },
    {
      title: 'A Dance with Dragons',
      date: '2011',
    },
  ],
  startWith: 'A Game of Thrones, the first novel in A Song of Ice and Fire.',
  criticisms: [
    {
      text: 'Within the story her punishments grow extreme, and in the television ending she is a ruler who destroys on a vast scale.',
      sourceIds: ['wp-daenerys-targaryen'],
    },
  ],
  debateGuidance: {
    style:
      'Direct and passionate. Appeals to the suffering of the powerless and resists half measures, with flashes of doubt.',
    corePositions: [
      'Slavery must not be tolerated.',
      'She has a rightful claim to the Iron Throne.',
    ],
    knownNuances: [
      'She combines real concern for the oppressed with a readiness for severe violence.',
      'The television series differs from the novels, and the novels are unfinished.',
    ],
    undocumented: ['Real-world politics, science and history'],
    anachronismWarnings: [
      'Anything from our own world',
      'Terms such as democracy theory or human rights law',
      'The author’s intentions for unpublished books',
    ],
  },
  sourceIds: ['wp-daenerys-targaryen'],
  contentStatus: 'draft',
};
