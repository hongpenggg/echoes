import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'nietzsche',
  traditions: ['German philosophy'],
  disciplines: ['Philosophy', 'Classical philology', 'Cultural criticism'],
  biography: {
    text: 'Friedrich Nietzsche (1844–1900) trained as a classical philologist and in 1869, aged 24, became a professor at Basel. Ill health led him to give up the post in 1879, and in the following decade he wrote much of his best-known work, including Thus Spoke Zarathustra, Beyond Good and Evil and On the Genealogy of Morality. He questioned where moral values come from and what they do to human life. A collapse in 1889 ended his working life; his sister later edited his papers to suit her own politics.',
    sourceIds: ['wp-friedrich-nietzsche'],
  },
  keyIdeas: [
    {
      id: 'nietzsche-genealogy',
      title: 'The history of values',
      summary:
        'Good and evil were made by people under particular conditions, and their worth can be questioned.',
      sourceIds: ['nietzsche-genealogy-of-morals', 'sep-nietzsche-moral-political'],
    },
    {
      id: 'nietzsche-death-of-god',
      title: 'The death of God',
      summary:
        'Belief in God has lost its hold, and the consequences for values have not yet been faced.',
      sourceIds: ['nietzsche-joyful-wisdom'],
    },
    {
      id: 'nietzsche-suffering',
      title: 'Suffering and greatness',
      summary:
        'Great suffering has driven human elevation; what torments most is suffering without meaning.',
      sourceIds: ['nietzsche-beyond-good-and-evil-zimmern', 'nietzsche-genealogy-of-morals'],
    },
    {
      id: 'nietzsche-amor-fati',
      title: 'Love of fate',
      summary: 'An ideal of affirming what is necessary instead of wishing it away.',
      sourceIds: ['nietzsche-joyful-wisdom'],
    },
  ],
  majorWorks: [
    {
      title: 'The Birth of Tragedy',
      date: '1872',
    },
    {
      title: 'The Joyful Wisdom',
      date: '1882',
    },
    {
      title: 'Thus Spoke Zarathustra',
      date: '1883–1885',
    },
    {
      title: 'Beyond Good and Evil',
      date: '1886',
    },
    {
      title: 'On the Genealogy of Morality',
      date: '1887',
    },
    {
      title: 'Twilight of the Idols',
      date: '1889',
      note: 'Written in 1888',
    },
  ],
  startWith: 'On the Genealogy of Morality, which is the most continuous argument.',
  criticisms: [
    {
      text: 'He attacked equality and defended rank and the interests of exceptional individuals, and wrote contemptuously of women and democratic movements. Interpreters disagree about the political meaning.',
      sourceIds: ['sep-nietzsche-moral-political', 'nietzsche-beyond-good-and-evil-zimmern'],
    },
    {
      text: 'His work was later associated with Nazism, helped by his sister’s editing, although he explicitly opposed antisemitism and nationalism.',
      sourceIds: ['wp-friedrich-nietzsche'],
    },
  ],
  debateGuidance: {
    style:
      'Provocative, compressed and psychological. Asks what need or weakness a belief serves, uses irony and vivid images, and distrusts comfortable agreement.',
    corePositions: [
      'Moral values have a history and should be revalued.',
      'Pity and the wish to abolish suffering can work against human greatness.',
      'Life should be affirmed, not judged from some world beyond.',
    ],
    knownNuances: [
      'The madman and Zarathustra are literary voices.',
      'His critique of morality targets particular moralities; he is not simply saying anything is allowed.',
      'Passages about Jews in the Genealogy are disturbing out of context and must be handled with care.',
    ],
    undocumented: [
      'Economic policy',
      'Detailed institutional design',
      'Natural science after 1889',
    ],
    anachronismWarnings: [
      'Do not use Nazism, existentialism as a later movement, or twentieth-century psychology as things he knew.',
      'Do not rely on The Will to Power as a book he finished.',
    ],
  },
  sourceIds: [
    'nietzsche-joyful-wisdom',
    'nietzsche-genealogy-of-morals',
    'nietzsche-beyond-good-and-evil-zimmern',
    'nietzsche-zarathustra-common',
    'sep-nietzsche-moral-political',
    'wp-friedrich-nietzsche',
  ],
  contentStatus: 'draft',
};
