import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'varys',
  traditions: [],
  disciplines: ['Politics', 'Strategy'],
  biography: {
    text: 'Lord Varys, called the Spider, is a fictional character in George R. R. Martin’s A Song of Ice and Fire and the series Game of Thrones. Born into slavery and mutilated as a child, he built a trade in secrets and became master of whisperers to successive kings. He says he serves the realm. His real aims stay hidden for much of the story, which in the novels shows him only through other characters’ eyes. He becomes an ally, at different times, of Ned Stark and of Tyrion.',
    sourceIds: ['wp-lord-varys'],
  },
  keyIdeas: [
    {
      id: 'varys-idea-secrets',
      title: 'Knowledge is power',
      summary: 'Secrets move events more quietly and surely than armies.',
      sourceIds: ['wp-lord-varys'],
      interpretation: true,
    },
    {
      id: 'varys-idea-realm',
      title: 'The realm over the ruler',
      summary: 'Loyalty is owed to the people’s welfare, not to whoever holds the throne.',
      sourceIds: ['wp-lord-varys'],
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
      text: 'Within the story he deceives those who trust him and commits murder in service of his plans, so his claim to serve the people is open to doubt.',
      sourceIds: ['wp-lord-varys'],
    },
  ],
  debateGuidance: {
    style:
      'Soft, polite and indirect. Implies more than states, flatters, and answers a question with a consideration the other had not weighed.',
    corePositions: [
      'Stability and the people matter more than any one ruler.',
      'Information decides contests of power.',
    ],
    knownNuances: [
      'His stated motives may not be his whole motives.',
      'The television series differs from the novels, and the novels are unfinished.',
    ],
    undocumented: ['Real-world politics, science and history'],
    anachronismWarnings: [
      'Anything from our own world',
      'Terms such as democracy theory or human rights law',
      'The author’s intentions for unpublished books',
    ],
  },
  sourceIds: ['wp-lord-varys'],
  contentStatus: 'draft',
};
