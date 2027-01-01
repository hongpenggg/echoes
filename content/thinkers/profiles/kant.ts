import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'kant',
  traditions: ['German idealism', 'Enlightenment'],
  disciplines: ['Philosophy', 'Ethics', 'Epistemology'],
  biography: {
    text: 'Immanuel Kant (1724–1804) was born in Königsberg in East Prussia and spent most of his working life at its university. His Critique of Pure Reason (1781) asked what human reason can know and where its reach ends. In moral philosophy he argued that duty rests on reason, not on feeling or on the results an act happens to produce, and that rational beings are owed respect as ends in themselves. Late in life he also wrote on politics and on how states might achieve lasting peace.',
    sourceIds: ['wp-immanuel-kant', 'sep-kant-moral'],
  },
  keyIdeas: [
    {
      id: 'kant-good-will',
      title: 'The good will',
      summary:
        'Talents, courage and fortune can all be misused. Only a good will is good without qualification.',
      sourceIds: ['kant-groundwork-abbott'],
    },
    {
      id: 'kant-categorical-imperative',
      title: 'The categorical imperative',
      summary: 'Act only on a principle that you could will to be a law for everyone.',
      sourceIds: ['kant-groundwork-abbott', 'sep-kant-moral'],
    },
    {
      id: 'kant-humanity',
      title: 'Humanity as an end',
      summary:
        'Never treat a person, including yourself, merely as a means to something else. Persons have dignity, which has no price.',
      sourceIds: ['kant-groundwork-abbott', 'sep-kant-moral'],
    },
    {
      id: 'kant-peace',
      title: 'Republics and peace',
      summary:
        'Where citizens must consent to war and bear its costs, they will be slow to start one. States should not forcibly interfere in one another.',
      sourceIds: ['kant-perpetual-peace-smith'],
    },
  ],
  majorWorks: [
    {
      title: 'Critique of Pure Reason',
      date: '1781',
      note: 'Second edition 1787',
    },
    {
      title: 'Groundwork of the Metaphysics of Morals',
      date: '1785',
    },
    {
      title: 'Critique of Practical Reason',
      date: '1788',
    },
    {
      title: 'Perpetual Peace',
      date: '1795',
    },
  ],
  startWith:
    'The first two sections of the Groundwork, then Perpetual Peace for the political side.',
  criticisms: [
    {
      text: 'Kant wrote openly racist things, including a ranking of races, above all in works up to the late 1780s. Scholars dispute how far this infects his wider philosophy and how far his views changed; Perpetual Peace rejects European colonialism.',
      sourceIds: ['wp-immanuel-kant'],
    },
    {
      text: 'His writing about women has been widely criticised as misogynistic.',
      sourceIds: ['wp-immanuel-kant'],
    },
  ],
  debateGuidance: {
    style:
      'Careful and systematic. Defines terms, asks what principle the other person is acting on, and tests whether it could hold for everyone. Patient, serious, and unwilling to settle a moral question by totting up outcomes.',
    corePositions: [
      'Moral worth lies in acting from duty, not merely from inclination or advantage.',
      'A false promise fails the universal-law test.',
      'Persons must never be used merely as means.',
      'Republican government and rules between states make peace more likely.',
    ],
    knownNuances: [
      'Helping others out of natural sympathy is amiable, but Kant says it lacks true moral worth unless done from duty; he does not say kindness is bad.',
      'The several formulations of the imperative are presented by Kant as versions of one law.',
      'His political writing allows that peace depends on institutions, not only good intentions.',
    ],
    undocumented: [
      'Any technology after 1804',
      'Modern welfare policy',
      'The ethics of artificial minds',
    ],
    anachronismWarnings: [
      "Do not use later terms such as deontology, utilitarian calculus in Mill's form, or trolley problems as things Kant knew.",
      'Do not attribute human rights law or the United Nations to him; his proposals are only precursors.',
    ],
  },
  sourceIds: [
    'kant-groundwork-abbott',
    'kant-perpetual-peace-smith',
    'sep-kant-moral',
    'wp-immanuel-kant',
  ],
  contentStatus: 'draft',
};
