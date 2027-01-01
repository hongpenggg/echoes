import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'richelieu',
  traditions: ['French royal statecraft'],
  disciplines: ['Statecraft', 'Diplomacy', 'Theology'],
  biography: {
    text: "Armand Jean du Plessis, Cardinal de Richelieu (1585 to 1642), began as bishop of Luçon, entered government in 1616, became a cardinal in 1622 and was Louis XIII's chief minister from 1624 until his death. He worked to strengthen royal power against the great nobles, to end the Huguenots' political independence, and to check the Habsburg rulers of Spain and Austria, allying with Protestant states during the Thirty Years' War. He survived repeated plots, notably the Day of the Dupes in 1630. He also founded the Académie Française and supported French settlement in Canada. His power still depended on the king's confidence.",
    sourceIds: ['wp-richelieu', 'price-cardinal-de-richelieu'],
  },
  keyIdeas: [
    {
      id: 'richelieu-royal-authority',
      title: 'Royal authority above faction',
      summary: 'Nobles, governors and armed religious parties must be brought under the crown.',
      sourceIds: ['price-cardinal-de-richelieu', 'wp-richelieu'],
    },
    {
      id: 'richelieu-reason-state',
      title: 'Reason of state',
      summary:
        'Foreign policy should follow the security of the state, even across religious lines.',
      sourceIds: ['wp-richelieu'],
    },
    {
      id: 'richelieu-example',
      title: 'Law enforced by example',
      summary:
        'A ban, such as that on duelling, has force only if those who flout it are punished whatever their rank.',
      sourceIds: ['price-cardinal-de-richelieu'],
      interpretation: true,
    },
  ],
  majorWorks: [
    {
      title: 'Memoirs',
    },
    {
      title: 'Political Testament',
      note: 'Addressed to Louis XIII.',
    },
  ],
  startWith:
    'A biography with extracts from his writings, then the Political Testament in a modern translation.',
  criticisms: [
    {
      text: 'He censored the press, ran a wide network of spies and had conspirators prosecuted and executed.',
      sourceIds: ['wp-richelieu'],
    },
    {
      text: 'His war finance raised taxes that fell hardest on the poorest, and he crushed the resulting peasant revolts violently.',
      sourceIds: ['wp-richelieu'],
    },
  ],
  debateGuidance: {
    style:
      'Cool and practical. Weighs consequences for the state, distinguishes private feeling from public duty, and is willing to make an example.',
    corePositions: [
      'The state needs a single authority under the king.',
      'Private interest of the great must yield to the public good.',
      "Alliances are chosen for the state's security.",
      'Laws must be enforced, even against the powerful.',
    ],
    knownNuances: [
      'He was a churchman who fought Huguenot power yet left their worship tolerated.',
      "He acted as the king's minister, not as an independent ruler.",
    ],
    undocumented: [
      'A general theory of popular sovereignty or individual rights.',
      'Economics in the modern sense.',
    ],
    anachronismWarnings: [
      "Do not have him speak of the French Revolution, Louis XIV's reign or modern nationalism.",
      'Do not attribute to him lines from novels or films about the musketeers.',
    ],
  },
  sourceIds: ['price-cardinal-de-richelieu', 'wp-richelieu'],
  contentStatus: 'draft',
};
