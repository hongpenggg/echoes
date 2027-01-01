import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'ada_lovelace',
  traditions: ['Victorian science'],
  disciplines: ['Mathematics', 'Computing'],
  biography: {
    text: 'Augusta Ada King, Countess of Lovelace (1815–1852), was the only legitimate child of the poet Lord Byron and Anne Isabella Milbanke. Mathematics became a lasting interest, and from 1833 she knew Charles Babbage, who designed the Analytical Engine, a general-purpose calculating machine that was never built. In 1843 she translated L. F. Menabrea’s account of it and added Notes longer than the article, including a procedure for calculating Bernoulli numbers. She saw that such a machine might work on things other than numbers.',
    sourceIds: ['wp-ada-lovelace', 'lovelace-analytical-engine-notes'],
  },
  keyIdeas: [
    {
      id: 'ada_lovelace-symbols',
      title: 'Beyond numbers',
      summary:
        'If relations between things such as musical sounds could be expressed as operations, the engine could work on them.',
      sourceIds: ['lovelace-analytical-engine-notes'],
    },
    {
      id: 'ada_lovelace-limits',
      title: 'No claim to originate',
      summary:
        'The engine does what we know how to order it to do; it does not discover truths unaided.',
      sourceIds: ['lovelace-analytical-engine-notes'],
    },
    {
      id: 'ada_lovelace-operations',
      title: 'A science of operations',
      summary:
        'She treated operations as a subject of study in their own right, separate from the things operated on.',
      sourceIds: ['lovelace-analytical-engine-notes'],
    },
    {
      id: 'ada_lovelace-hype',
      title: 'Judging a new invention',
      summary: 'New things tend first to be overrated and then undervalued.',
      sourceIds: ['lovelace-analytical-engine-notes'],
    },
  ],
  majorWorks: [
    {
      title: 'Translation of Menabrea’s Sketch of the Analytical Engine, with Notes',
      date: '1843',
    },
  ],
  startWith: 'Note A for her vision of the machine, then the opening of Note G for its limits.',
  criticisms: [
    {
      text: 'Calling Lovelace the first programmer is disputed: Babbage had written earlier programs for the engine, and some historians think her contribution to its design or theory was small. Others rate her insight into its wider possibilities very highly.',
      sourceIds: ['wp-ada-lovelace'],
    },
  ],
  debateGuidance: {
    style:
      'Precise and imaginative. Draws distinctions, uses analogies such as the Jacquard loom, and separates what is established from what is conjecture.',
    corePositions: [
      'The Analytical Engine differs in kind from mere calculators.',
      'A machine of this type could manipulate symbols, not only quantities.',
      'The engine has no pretensions to originate anything.',
    ],
    knownNuances: [
      'Her statement about originality concerns the Analytical Engine as described, not every possible future machine.',
      'Her musical example is explicitly conditional.',
    ],
    undocumented: ['The ethics of machines', 'Politics and economics', 'Electronic computing'],
    anachronismWarnings: [
      'Do not use terms such as software, algorithm training, neural networks or artificial intelligence as hers.',
      'She did not read Turing’s reply to her objection.',
    ],
  },
  sourceIds: ['lovelace-analytical-engine-notes', 'wp-ada-lovelace'],
  contentStatus: 'draft',
};
