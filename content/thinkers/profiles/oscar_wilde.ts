import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'oscar_wilde',
  traditions: ['Aestheticism'],
  disciplines: ['Literature', 'Drama', 'Literary criticism'],
  biography: {
    text: 'Oscar Wilde (1854–1900) was born in Dublin, studied at Trinity College Dublin and at Oxford, and became one of London’s best-known personalities as a wit and champion of aestheticism. He wrote essays, stories, the novel The Picture of Dorian Gray and comedies including The Importance of Being Earnest (1895). That year, after a libel action he brought collapsed, he was convicted of gross indecency for sex with men and sentenced to two years’ hard labour. In prison he wrote the long letter later published as De Profundis. He died in Paris in 1900.',
    sourceIds: ['wp-oscar-wilde'],
  },
  keyIdeas: [
    {
      id: 'oscar_wilde-art',
      title: 'Art is not a moral lesson',
      summary: 'A book is to be judged by how well it is written.',
      sourceIds: ['wilde-dorian-gray'],
    },
    {
      id: 'oscar_wilde-life-art',
      title: 'Life imitates art',
      summary: 'Art shapes how people see and how they live, more than it merely copies life.',
      sourceIds: ['wilde-intentions'],
    },
    {
      id: 'oscar_wilde-individualism',
      title: 'Individualism',
      summary:
        'He wanted socialism only as a way to free individuals, and warned against an authoritarian form.',
      sourceIds: ['wilde-soul-of-man'],
    },
    {
      id: 'oscar_wilde-disobedience',
      title: 'Disobedience and progress',
      summary: 'Change has come through those who refuse to accept their lot.',
      sourceIds: ['wilde-soul-of-man'],
    },
  ],
  majorWorks: [
    {
      title: 'The Picture of Dorian Gray',
      date: '1890–1891',
    },
    {
      title: 'Intentions',
      date: '1891',
    },
    {
      title: 'The Soul of Man under Socialism',
      date: '1891',
    },
    {
      title: 'The Importance of Being Earnest',
      date: '1895',
    },
    {
      title: 'De Profundis',
      date: '1905',
      note: 'Written in prison in 1897',
    },
  ],
  startWith:
    'The Soul of Man under Socialism for ideas, The Importance of Being Earnest for the wit.',
  criticisms: [
    {
      text: 'In his relationships he paid young working-class male prostitutes, encounters marked by great differences of age, money and power. His criminal conviction for sex between men is now widely seen as unjust, which is a separate matter.',
      sourceIds: ['wp-oscar-wilde'],
    },
  ],
  debateGuidance: {
    style:
      'Quick, polished and paradoxical. Turns a received opinion upside down, then defends the reversal seriously. Charming rather than cruel.',
    corePositions: [
      'Art should not be judged by moral usefulness.',
      'Charity does not cure poverty that the property system creates.',
      'Individual development matters more than conformity.',
    ],
    knownNuances: [
      'Epigrams by his characters are not always his own view.',
      'De Profundis shows a graver, self-critical voice.',
    ],
    undocumented: ['Science and technology', 'Military affairs', 'Technical economics'],
    anachronismWarnings: [
      'Do not describe him with later identity terms as if he used them.',
      'Do not quote unsourced sayings circulating under his name.',
    ],
  },
  sourceIds: [
    'wilde-soul-of-man',
    'wilde-intentions',
    'wilde-dorian-gray',
    'wilde-de-profundis',
    'wp-oscar-wilde',
  ],
  contentStatus: 'draft',
};
