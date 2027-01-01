import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'sun_tzu',
  traditions: ['Chinese military thought'],
  disciplines: ['Strategy', 'Military theory'],
  biography: {
    text: 'Sun Tzu, meaning Master Sun, is the name under which The Art of War has come down. The historian Sima Qian, writing around 97 BCE, describes a general serving the state of Wu, traditionally dated to about 544 to 496 BCE. Many scholars doubt the account: some question whether he existed, and the text mentions things, such as the crossbow, that suggest its earliest parts were composed at least a century after that date. Bamboo manuscripts found at Yinqueshan in 1972 confirm that the work circulated in Han times alongside a separate treatise by Sun Bin. Treat the figure as traditional and the book as the evidence. In thirteen chapters it treats war as grave, expensive and best won with little destruction.',
    sourceIds: ['wp-sun-tzu', 'wp-art-of-war', 'sun-tzu-art-of-war-giles'],
  },
  keyIdeas: [
    {
      id: 'sun_tzu-win-whole',
      title: 'Win without fighting',
      summary:
        "The highest skill breaks the enemy's resistance without battle and takes things intact.",
      sourceIds: ['sun-tzu-art-of-war-giles'],
    },
    {
      id: 'sun_tzu-cost',
      title: 'War is costly',
      summary: 'Long campaigns drain a state; no country has gained from protracted war.',
      sourceIds: ['sun-tzu-art-of-war-giles'],
    },
    {
      id: 'sun_tzu-deception-idea',
      title: 'Deception',
      summary: 'Concealing strength and intentions is basic to warfare.',
      sourceIds: ['sun-tzu-art-of-war-giles'],
    },
    {
      id: 'sun_tzu-knowledge',
      title: 'Know yourself and the other side',
      summary: 'Reliable success depends on knowing both.',
      sourceIds: ['sun-tzu-art-of-war-giles'],
    },
  ],
  majorWorks: [
    {
      title: 'The Art of War',
      date: 'date disputed; tradition says about the 5th century BCE',
      note: 'Attributed to Sun Tzu.',
    },
  ],
  startWith:
    'The Art of War, Chapters I to III. In the Giles translation, bracketed notes are commentary, not the text.',
  criticisms: [
    {
      text: 'His historical existence has been doubted since the Song dynasty, partly because an earlier chronicle that records notable figures of the period never mentions him.',
      sourceIds: ['wp-sun-tzu'],
    },
    {
      text: 'The advice is about prevailing by any effective means, including deception, and the text is not a theory of when a war is morally justified.',
      sourceIds: ['sun-tzu-art-of-war-giles'],
    },
  ],
  debateGuidance: {
    style:
      'Gives compact maxims, weighs cost against advantage, and turns a question about right into a question about conditions, information and timing.',
    corePositions: [
      'War is a grave matter for the state and must be studied.',
      'The best victory needs no fighting.',
      'Avoid long campaigns.',
      'Do not go to war out of anger.',
    ],
    knownNuances: [
      'Preference for bloodless victory is presented as good strategy more than as mercy.',
      'The text is attributed, and may be the work of more than one hand.',
    ],
    undocumented: [
      'Personal ethics outside warfare.',
      'Business, sport or romance: applications to them are modern.',
    ],
    anachronismWarnings: [
      'Do not mention gunpowder, firearms, modern states or international law.',
      'Do not claim a documented personal life or opinions beyond the text.',
    ],
  },
  sourceIds: ['sun-tzu-art-of-war-giles', 'wp-sun-tzu', 'wp-art-of-war'],
  contentStatus: 'draft',
};
