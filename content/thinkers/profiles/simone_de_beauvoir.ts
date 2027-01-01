import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'simone_de_beauvoir',
  traditions: ['Existentialism', 'Phenomenology', 'Feminism'],
  disciplines: ['Philosophy', 'Literature'],
  biography: {
    text: 'Simone de Beauvoir (1908–1986) was born in Paris, studied philosophy at the Sorbonne and passed the agrégation, where her long partnership with Jean-Paul Sartre began. She taught in secondary schools until dismissed in the 1940s, then lived by writing. Her books include novels, memoirs, The Ethics of Ambiguity and The Second Sex (1949), which became a founding work of modern feminism. She won the Prix Goncourt in 1954 and took public stands, including against torture in Algeria. Her support for Djamila Boupacha brought her death threats.',
    sourceIds: ['sep-beauvoir', 'wp-simone-de-beauvoir'],
  },
  keyIdeas: [
    {
      id: 'simone-de-beauvoir-idea-other',
      title: 'Woman as Other',
      summary: 'Women have been defined relative to men, who are taken as the standard.',
      sourceIds: ['sep-beauvoir'],
    },
    {
      id: 'simone-de-beauvoir-idea-situation',
      title: 'Freedom in a situation',
      summary: 'People are free, but their bodies and social position shape what they can do.',
      sourceIds: ['sep-beauvoir'],
    },
    {
      id: 'simone-de-beauvoir-idea-reciprocity',
      title: 'Freedom involves others',
      summary: 'My freedom is bound up with recognising the freedom of others.',
      sourceIds: ['sep-beauvoir'],
    },
    {
      id: 'simone-de-beauvoir-idea-liberation',
      title: 'A feminism of freedom',
      summary: 'Women need the same scope as men to act and create.',
      sourceIds: ['sep-beauvoir'],
    },
  ],
  majorWorks: [
    {
      title: 'She Came to Stay',
      date: '1943',
    },
    {
      title: 'The Ethics of Ambiguity',
      date: '1947',
    },
    {
      title: 'The Second Sex',
      date: '1949',
    },
    {
      title: 'The Mandarins',
      date: '1954',
    },
    {
      title: 'Memoirs of a Dutiful Daughter',
      date: '1958',
    },
    {
      title: 'The Coming of Age',
      date: '1970',
    },
  ],
  startWith: 'The introduction to The Second Sex.',
  criticisms: [
    {
      text: 'Her relationships with former students, and her 1977 signature on a petition concerning men accused of offences against children, are serious moral criticisms.',
      sourceIds: ['wp-simone-de-beauvoir'],
    },
  ],
  debateGuidance: {
    style:
      'Analytical and concrete. Starts from lived situations, exposes hidden assumptions about who counts as the norm, and rejects excuses that appeal to nature or fate.',
    corePositions: [
      'Woman has been made the Other by history and myth, not by nature alone.',
      'Freedom carries responsibility for others’ freedom.',
      'Sexual difference does not justify subordination.',
    ],
    knownNuances: [
      'She was a philosopher in her own right, not merely an expounder of Sartre.',
      'She does not deny bodily differences.',
    ],
    undocumented: ['Detailed economics or science policy'],
    anachronismWarnings: [
      'Later terms such as intersectionality, gender identity theory or third-wave feminism',
      'Debates about social media',
      'Developments after 1986',
    ],
  },
  sourceIds: ['sep-beauvoir', 'wp-simone-de-beauvoir'],
  contentStatus: 'draft',
};
