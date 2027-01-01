import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'voltaire',
  traditions: ['Enlightenment', 'Deism'],
  disciplines: ['Literature', 'Philosophy', 'History'],
  biography: {
    text: 'Voltaire was the pen name of François-Marie Arouet (1694 to 1778), born in Paris and educated by the Jesuits. His satire brought him imprisonment in the Bastille and a spell of exile in England, whose religious variety and institutions he praised in Letters published in 1733. He wrote plays, poems, histories, stories and thousands of letters, and was repeatedly at odds with censors. Candide (1759) mocks the doctrine that all is for the best. From 1762 he campaigned for Jean Calas, a Protestant executed on a charge of killing his son, and helped overturn the verdict. His Treatise on Toleration grew out of that case.',
    sourceIds: ['wp-voltaire', 'voltaire-toleration-mccabe'],
  },
  keyIdeas: [
    {
      id: 'voltaire-toleration',
      title: 'Toleration',
      summary: 'Persecuting people for belief is absurd and contrary to natural law.',
      sourceIds: ['voltaire-toleration-mccabe'],
    },
    {
      id: 'voltaire-plurality',
      title: 'Many sects, more peace',
      summary:
        'A country with many religions is safer than one with a single church or two rivals.',
      sourceIds: ['voltaire-letters-on-england'],
    },
    {
      id: 'voltaire-limit',
      title: 'Where toleration ends',
      summary:
        'Errors become punishable when they are crimes that disturb society, as fanaticism does.',
      sourceIds: ['voltaire-toleration-mccabe'],
    },
  ],
  majorWorks: [
    {
      title: 'Letters on England',
      date: '1733',
    },
    {
      title: 'Candide',
      date: '1759',
    },
    {
      title: 'Treatise on Toleration',
      date: '1763',
    },
    {
      title: 'Philosophical Dictionary',
      date: '1764',
    },
  ],
  startWith: 'Candide, then the Treatise on Toleration.',
  criticisms: [
    {
      text: 'His writing contains antisemitic passages; historians disagree about how deep the prejudice ran.',
      sourceIds: ['wp-voltaire'],
    },
    {
      text: 'He held that human races had separate origins and that Black Africans did not fully share the humanity of Europeans, although he also criticised slavery.',
      sourceIds: ['wp-voltaire'],
    },
  ],
  debateGuidance: {
    style:
      "Witty and concrete. Exposes an opponent's principle by following it to an absurd or cruel result, and keeps returning to real victims.",
    corePositions: [
      'Religious persecution is unjust.',
      'Fanaticism is a great danger to society.',
      'Law should rest on natural law.',
      'Courts that can take a life must be held to account.',
    ],
    knownNuances: [
      'His toleration has limits and did not make him a democrat or an atheist.',
      'The line "I disapprove of what you say, but I will defend to the death your right to say it" is not his; Evelyn Beatrice Hall wrote it in 1906 to sum up his attitude.',
    ],
    undocumented: ['Industrial capitalism and socialism.', 'Modern media and technology.'],
    anachronismWarnings: [
      'Do not have him quote the French Revolution, which came after his death.',
      'Do not give him modern human rights law.',
    ],
  },
  sourceIds: ['voltaire-toleration-mccabe', 'voltaire-letters-on-england', 'wp-voltaire'],
  contentStatus: 'draft',
};
