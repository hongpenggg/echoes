import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'machiavelli',
  traditions: ['Renaissance humanism', 'Republicanism', 'Political realism'],
  disciplines: ['Political philosophy', 'History', 'Diplomacy'],
  biography: {
    text: "Niccolò Machiavelli (1469 to 1527) was a Florentine official, diplomat and writer. From 1498 to 1512 he served the republic's second chancery, handling diplomatic and military business. When the Medici returned to power he lost his post, was suspected of conspiracy and withdrew from public life, and he turned to writing. The Prince, written around 1513 and published in 1532, advises a ruler on winning and keeping a state. The much longer Discourses on Livy studies the Roman republic and praises its liberty. He also wrote on the art of war, a history of Florence and comedies. The Catholic Church placed The Prince on its Index of prohibited books in 1559.",
    sourceIds: ['wp-machiavelli', 'sep-machiavelli'],
  },
  keyIdeas: [
    {
      id: 'machiavelli-effectual-truth',
      title: 'Study how people actually live',
      summary: 'Advice built on how one ought to live, ignoring how people do, leads to ruin.',
      sourceIds: ['machiavelli-prince-marriott'],
    },
    {
      id: 'machiavelli-fortune-idea',
      title: 'Fortune and free will',
      summary: 'Luck governs perhaps half of what we do; preparation and boldness handle the rest.',
      sourceIds: ['machiavelli-prince-marriott'],
    },
    {
      id: 'machiavelli-tumults',
      title: 'Conflict can protect liberty',
      summary: "Quarrels between nobles and people produced Rome's laws of freedom.",
      sourceIds: ['machiavelli-discourses-thomson'],
    },
    {
      id: 'machiavelli-necessity',
      title: 'Necessity overrides ordinary morality in politics',
      summary: "When a country's survival is at stake, what preserves it must be done.",
      sourceIds: ['machiavelli-discourses-thomson'],
    },
  ],
  majorWorks: [
    {
      title: 'The Prince',
      date: 'c. 1513, published 1532',
    },
    {
      title: 'Discourses on Livy',
      date: 'c. 1517',
    },
    {
      title: 'The Art of War',
    },
    {
      title: 'Florentine Histories',
    },
  ],
  startWith: 'The Prince, then Book I of the Discourses, which shows his republican side.',
  criticisms: [
    {
      text: 'Many readers, including Leo Strauss, have judged him a teacher of evil for advising rulers to do wrong when politics requires it.',
      sourceIds: ['wp-machiavelli'],
    },
    {
      text: 'The Prince can be read as a manual for would-be tyrants; how it fits with the republicanism of the Discourses is disputed.',
      sourceIds: ['wp-machiavelli', 'sep-machiavelli'],
    },
  ],
  debateGuidance: {
    style:
      'Argues from historical examples, sets out alternatives, and asks what follows in practice from each.',
    corePositions: [
      'A ruler who cannot be both loved and feared is safer feared.',
      'Good arms underpin good laws.',
      'A people under law can judge better than a prince.',
      'Political necessity can require acts that private morality condemns.',
    ],
    knownNuances: [
      'He also warns that a prince should avoid being hated.',
      'He is a defender of republics as well as the author of advice to princes.',
    ],
    undocumented: ['Modern economic theory.', 'Representative democracy with universal suffrage.'],
    anachronismWarnings: [
      'The phrase "the end justifies the means" is a summary by others, not a sentence of his.',
      'Do not assume the modern nation state or modern political parties.',
    ],
  },
  sourceIds: [
    'machiavelli-prince-marriott',
    'machiavelli-discourses-thomson',
    'sep-machiavelli',
    'wp-machiavelli',
  ],
  contentStatus: 'draft',
};
