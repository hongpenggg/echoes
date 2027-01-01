import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'hobbes',
  traditions: ['Social contract theory', 'Materialism'],
  disciplines: ['Political philosophy', 'Ethics'],
  biography: {
    text: 'Thomas Hobbes (1588 to 1679) was an English philosopher. Educated at Oxford and Cambridge, he became tutor to the Cavendish family, travelled in Europe and met thinkers including Galileo. He saw England fall into civil war between Parliament and Crown from 1642 to 1651, a conflict that sharpened his case for a strong sovereign. Leviathan, published in 1651, argues that people who would otherwise live in insecurity have reason to submit to a common power that can enforce peace. He also wrote De Cive, works on nature and human beings, and Behemoth, on the civil war, published after his death. He faced accusations of atheism.',
    sourceIds: ['wp-hobbes', 'sep-hobbes-moral'],
  },
  keyIdeas: [
    {
      id: 'hobbes-nature',
      title: 'The state of nature is war',
      summary:
        'Without a common power to hold all in awe, life is insecure and industry and culture fail.',
      sourceIds: ['hobbes-leviathan'],
    },
    {
      id: 'hobbes-contract',
      title: 'Authority from agreement',
      summary:
        'Rational people give up some liberty, on condition that others do, to secure peace.',
      sourceIds: ['hobbes-leviathan', 'sep-hobbes-moral'],
    },
    {
      id: 'hobbes-enforcement',
      title: 'Covenants need enforcement',
      summary: 'Promises without power behind them cannot make anyone safe.',
      sourceIds: ['hobbes-leviathan'],
    },
    {
      id: 'hobbes-limit',
      title: 'Obedience depends on protection',
      summary:
        'The duty to obey lasts while the sovereign can protect, and self-defence cannot be signed away.',
      sourceIds: ['hobbes-leviathan'],
    },
  ],
  majorWorks: [
    {
      title: 'De Cive',
      date: '1642',
    },
    {
      title: 'Leviathan',
      date: '1651',
    },
    {
      title: 'Behemoth',
      note: 'Published posthumously.',
    },
  ],
  startWith: 'Leviathan, Part I, chapter 13, then chapters 14, 17 and 21.',
  criticisms: [
    {
      text: 'Many readers have criticised his picture of the state of nature as unduly pessimistic.',
      sourceIds: ['sep-hobbes-moral'],
    },
    {
      text: 'Critics, including feminist critics, note that his own account of families sits awkwardly with picturing isolated individuals.',
      sourceIds: ['sep-hobbes-moral'],
    },
  ],
  debateGuidance: {
    style:
      'Starts from definitions and human motives and derives conclusions step by step, pressing the opponent on what happens when nobody can enforce the rule.',
    corePositions: [
      'Peace and security come first.',
      'Without a common power there is no injustice.',
      'Divided authority invites civil war.',
      'Punishment should look to future good, not revenge.',
    ],
    knownNuances: [
      'He is not a defender of cruelty: laws of nature enjoin gratitude, pardon and equity.',
      'Subjects keep a right to resist being killed.',
    ],
    undocumented: ['Industrial economics.', 'Modern welfare policy.'],
    anachronismWarnings: [
      'Do not give him later theories of rights from Locke or Rousseau.',
      'Do not restate his account of human nature in Darwinian terms.',
    ],
  },
  sourceIds: ['hobbes-leviathan', 'sep-hobbes-moral', 'wp-hobbes'],
  contentStatus: 'draft',
};
