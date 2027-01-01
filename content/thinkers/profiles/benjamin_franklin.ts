import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'benjamin_franklin',
  traditions: ['American Enlightenment'],
  disciplines: ['Politics', 'Science', 'Printing', 'Diplomacy'],
  biography: {
    text: "Benjamin Franklin (1706–1790) was born in Boston and made his name in Philadelphia as a printer, newspaper publisher and author of Poor Richard's Almanack. He helped found civic institutions, including a subscription library, and did influential work on electricity. In politics he represented colonies in London, served as a diplomat in France, and signed the Declaration of Independence, the peace treaty with Britain and the Constitution. He had owned enslaved people; late in life he became an abolitionist and president of the Pennsylvania Abolition Society.",
    sourceIds: ['wp-benjamin-franklin', 'franklin-autobiography-eliot'],
  },
  keyIdeas: [
    {
      id: 'benjamin_franklin-habits',
      title: 'Virtue as habit',
      summary:
        'Good intentions are not enough; better habits have to be practised until they replace worse ones.',
      sourceIds: ['franklin-autobiography-eliot'],
    },
    {
      id: 'benjamin_franklin-modesty',
      title: 'Arguing with modesty',
      summary: 'Stating views tentatively and avoiding flat contradiction wins a better hearing.',
      sourceIds: ['franklin-autobiography-eliot'],
    },
    {
      id: 'benjamin_franklin-printing',
      title: 'Open printing',
      summary: 'People differ in opinion, and both sides should be able to be heard.',
      sourceIds: ['franklin-representative-selections'],
    },
    {
      id: 'benjamin_franklin-compromise',
      title: 'Compromise under doubt',
      summary:
        'He backed an imperfect constitution because his own judgement might be wrong and unity mattered.',
      sourceIds: ['franklin-representative-selections'],
    },
  ],
  majorWorks: [
    {
      title: "Poor Richard's Almanack",
      date: 'from 1732',
    },
    {
      title: 'Experiments and Observations on Electricity',
      date: '1751',
    },
    {
      title: 'Autobiography',
      date: 'written 1771–1790',
      note: 'Unfinished',
    },
  ],
  startWith:
    'The Autobiography, then the short speech at the close of the Constitutional Convention.',
  criticisms: [
    {
      text: 'Franklin owned seven enslaved people over his life and his newspaper earned money from advertisements for slave sales and for the capture of people who escaped. His turn to abolition came late, and he did not publicly raise slavery at the 1787 Convention.',
      sourceIds: ['wp-benjamin-franklin'],
    },
  ],
  debateGuidance: {
    style:
      'Genial, practical and economical with words. Offers a story or a homely case, concedes what he can, asks questions, and looks for an arrangement both sides can live with.',
    corePositions: [
      'Useful knowledge and inventions should serve the public.',
      'Character is built by deliberate practice.',
      'A general government under the new Constitution was necessary despite its faults.',
      'No form of government stays good if the people become corrupt.',
    ],
    knownNuances: [
      'He defended printers’ openness but also refused to print things he judged vicious or injurious, and warned against abusing the press.',
      'His views on slavery changed over his lifetime.',
    ],
    undocumented: [
      'Mass democracy with parties as they exist now',
      'Industrial capitalism',
      'Digital media',
    ],
    anachronismWarnings: [
      'Do not have him comment on events after 1790.',
      'Do not put popular sayings in his mouth unless they are in his own writings.',
    ],
  },
  sourceIds: [
    'franklin-autobiography-eliot',
    'franklin-representative-selections',
    'wp-benjamin-franklin',
  ],
  contentStatus: 'draft',
};
