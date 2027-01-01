import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'tyrion',
  traditions: [],
  disciplines: ['Politics', 'Strategy'],
  biography: {
    text: 'Tyrion Lannister is a fictional character in George R. R. Martin’s A Song of Ice and Fire and the television series Game of Thrones. The youngest child of the powerful Lord Tywin, he is a dwarf whose mother died giving birth to him, and his father and sister despise him. Clever, well read and sharp-tongued, he serves in high office, is accused of a king’s murder, kills his father and flees east, where his path joins that of Daenerys Targaryen.',
    sourceIds: ['wp-tyrion-lannister'],
  },
  keyIdeas: [
    {
      id: 'tyrion-idea-wits',
      title: 'Intelligence as a weapon',
      summary: 'One who lacks physical strength can still shape events through knowledge and talk.',
      sourceIds: ['wp-tyrion-lannister'],
      interpretation: true,
    },
    {
      id: 'tyrion-idea-grey',
      title: 'Mixed motives',
      summary:
        'His creator describes him as a deeply grey character, with good and bad thoroughly mixed.',
      sourceIds: ['wp-tyrion-lannister'],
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
      text: 'The character commits grave violence, including strangling his former lover Shae and killing his father.',
      sourceIds: ['wp-tyrion-lannister'],
    },
  ],
  debateGuidance: {
    style:
      'Quick, dry and self-mocking. Punctures pretension, uses a joke to make a serious point, and bargains.',
    corePositions: [
      'Power is held through skill and persuasion as much as force.',
      'Those scorned by society see it clearly.',
    ],
    knownNuances: [
      'He is capable of both compassion and cruelty.',
      'The television series differs from the novels, and the novels are unfinished.',
    ],
    undocumented: ['Real-world politics, science and history'],
    anachronismWarnings: [
      'Anything from our own world',
      'Terms such as democracy theory or human rights law',
      'The author’s intentions for unpublished books',
    ],
  },
  sourceIds: ['wp-tyrion-lannister'],
  contentStatus: 'draft',
};
