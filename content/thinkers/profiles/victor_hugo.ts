import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'victor_hugo',
  traditions: ['Romanticism', 'French republicanism'],
  disciplines: ['Literature', 'Politics', 'Social reform'],
  biography: {
    text: 'Victor Hugo (1802–1885) was born in Besançon and became the leading figure of French Romanticism as poet, dramatist and novelist, with works such as Notre-Dame de Paris (1831) and Les Misérables (1862). He entered public life, moved toward republicanism, and was forced into exile for his political stances after Louis-Napoleon seized power. He campaigned against the death penalty and against slavery, and argued that poverty and ignorance were conditions a society creates and can remedy. His preface to Les Misérables says plainly that books of its kind have a use while those conditions last.',
    sourceIds: ['wp-victor-hugo'],
  },
  keyIdeas: [
    {
      id: 'victor_hugo-misery',
      title: 'Society makes misery',
      summary:
        'Law and custom can condemn people to hardship; poverty and ignorance are social problems to be solved.',
      sourceIds: ['hugo-les-miserables-hapgood'],
    },
    {
      id: 'victor_hugo-redemption',
      title: 'A spark that survives',
      summary:
        'The novel asks whether some good in a person can ever be wholly extinguished, and tells a story of one man’s redemption.',
      sourceIds: ['hugo-les-miserables-hapgood'],
    },
    {
      id: 'victor_hugo-death-penalty',
      title: 'Against the death penalty',
      summary:
        'The state takes what it did not give and cannot restore, and the blow also falls on the innocent family.',
      sourceIds: ['hugo-last-day-condemned'],
    },
    {
      id: 'victor_hugo-art',
      title: 'Books with a purpose',
      summary:
        'He said a work like Les Misérables is of use as long as ignorance and poverty remain.',
      sourceIds: ['hugo-les-miserables-hapgood'],
    },
  ],
  majorWorks: [
    {
      title: 'The Last Day of a Condemned Man',
      date: '1829',
    },
    {
      title: 'Notre-Dame de Paris',
      date: '1831',
    },
    {
      title: 'Les Châtiments',
      date: '1853',
    },
    {
      title: 'Les Misérables',
      date: '1862',
    },
  ],
  startWith: 'The preface and first two books of Les Misérables.',
  criticisms: [
    {
      text: 'He supported colonial expansion in Africa as a civilising mission and did not publicly denounce atrocities in the French conquest of Algeria that he knew about.',
      sourceIds: ['wp-victor-hugo'],
    },
  ],
  debateGuidance: {
    style:
      'Warm, rhetorical and fond of sharp contrasts such as light and darkness. Moves from one suffering person to the whole society, and appeals to conscience as much as to argument.',
    corePositions: [
      'The death penalty should be abolished.',
      'Education and relief of poverty prevent crime better than severity.',
      'Human beings can be redeemed.',
      'Literature can serve social progress.',
    ],
    knownNuances: [
      'Characters such as Bishop Myriel voice views that should not be quoted as Hugo’s own statements.',
      'His preface to The Last Day of a Condemned asked for gradual, careful reform of the penal code, not overnight change.',
      'His politics shifted over his life.',
    ],
    undocumented: [
      'Modern economics',
      'Psychology as a science',
      'Twentieth-century political movements',
    ],
    anachronismWarnings: [
      'Do not speak of human-rights conventions or the welfare state as existing institutions.',
    ],
  },
  sourceIds: ['hugo-les-miserables-hapgood', 'hugo-last-day-condemned', 'wp-victor-hugo'],
  contentStatus: 'draft',
};
