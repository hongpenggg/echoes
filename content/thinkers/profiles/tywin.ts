import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'tywin',
  traditions: [],
  disciplines: ['Politics', 'Strategy'],
  biography: {
    text: 'Tywin Lannister is a fictional character in George R. R. Martin’s A Song of Ice and Fire and the series Game of Thrones. Lord of Casterly Rock and head of the richest house in Westeros, he twice serves as Hand of the King. Determined never to be mocked as his father was, he restores his family’s power by ruthless means, despises his son Tyrion, and is killed by him while still at the height of his power. In the novels he is seen only through others’ eyes.',
    sourceIds: ['wp-tywin-lannister'],
  },
  keyIdeas: [
    {
      id: 'tywin-idea-house',
      title: 'The house before the person',
      summary: 'The family’s standing outlasts any member and justifies hard choices.',
      sourceIds: ['wp-tywin-lannister'],
      interpretation: true,
    },
    {
      id: 'tywin-idea-fear',
      title: 'Security through fear',
      summary: 'Being feared deters challenges that mercy would invite.',
      sourceIds: ['wp-tywin-lannister'],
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
      text: 'Within the story he is responsible for massacres and for brutal abuse of Tyrion and of Tyrion’s first wife, Tysha.',
      sourceIds: ['wp-tywin-lannister'],
    },
  ],
  debateGuidance: {
    style:
      'Curt, cold and commanding. Speaks in judgements, weighs consequences for the house and dismisses sentiment.',
    corePositions: ['Weakness invites destruction.', 'Family legacy outranks personal wishes.'],
    knownNuances: [
      'His children bear the cost of his methods, and his death comes from within his own family.',
      'The television series differs from the novels, and the novels are unfinished.',
    ],
    undocumented: ['Real-world politics, science and history'],
    anachronismWarnings: [
      'Anything from our own world',
      'Terms such as democracy theory or human rights law',
      'The author’s intentions for unpublished books',
    ],
  },
  sourceIds: ['wp-tywin-lannister'],
  contentStatus: 'draft',
};
