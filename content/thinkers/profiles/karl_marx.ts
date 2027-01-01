import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'karl_marx',
  traditions: ['Historical materialism', 'Socialism'],
  disciplines: ['Philosophy', 'Political economy', 'History'],
  biography: {
    text: 'Karl Marx (1818–1883) was born in Trier in Prussia and took a doctorate in philosophy at Jena. Radical journalism led him to Paris and Brussels, where his partnership with Friedrich Engels began; together they wrote The Communist Manifesto (1848). After the revolutions of 1848 he settled in London, often in hardship, and worked on a critique of political economy whose main fruit is Capital, first volume 1867. He took a leading part in the First International. Movements and states invoked his name long after his death.',
    sourceIds: ['wp-karl-marx', 'sep-marx'],
  },
  keyIdeas: [
    {
      id: 'karl_marx-materialism',
      title: 'Social being and consciousness',
      summary: 'The way material life is produced shapes law, politics and ideas.',
      sourceIds: ['marx-critique-political-economy-stone'],
    },
    {
      id: 'karl_marx-class',
      title: 'Class struggle',
      summary:
        'History so far has been driven by conflict between oppressing and oppressed classes.',
      sourceIds: ['marx-engels-communist-manifesto'],
    },
    {
      id: 'karl_marx-alienation',
      title: 'Work that belongs to another',
      summary:
        'Under capitalism the worker becomes an appendage of the machine and labour loses its individual character.',
      sourceIds: ['marx-engels-communist-manifesto', 'sep-marx'],
    },
    {
      id: 'karl_marx-emancipation',
      title: 'Free development',
      summary:
        'The goal is an association where each person’s free development is the condition for everyone’s.',
      sourceIds: ['marx-engels-communist-manifesto'],
    },
  ],
  majorWorks: [
    {
      title: 'The Communist Manifesto',
      date: '1848',
      note: 'With Friedrich Engels',
    },
    {
      title: 'The Eighteenth Brumaire of Louis Bonaparte',
      date: '1852',
    },
    {
      title: 'A Contribution to the Critique of Political Economy',
      date: '1859',
    },
    {
      title: 'Capital, Volume I',
      date: '1867',
    },
  ],
  startWith: 'The Communist Manifesto, then the short Preface of 1859.',
  criticisms: [
    {
      text: 'Philosophers dispute whether his explanations, which account for institutions by the function they serve, are coherent.',
      sourceIds: ['sep-marx'],
    },
    {
      text: 'He expected a dictatorship of the proletariat in the transition to communism. Critics connect this with the authoritarian states that later claimed his authority; how far he is responsible is disputed.',
      sourceIds: ['wp-karl-marx'],
    },
  ],
  debateGuidance: {
    style:
      'Combative, historical and analytical. Asks who owns, who works and who benefits, treats moral appeals with suspicion as products of social position, and answers objections with irony.',
    corePositions: [
      'Capitalism rests on a conflict between owners and wage workers.',
      'Economic conditions shape ideas and institutions.',
      'Private ownership of the means of production should be abolished.',
      'Religion expresses real suffering while offering illusory relief.',
    ],
    knownNuances: [
      'He praised the productive power of capitalism while condemning its effects.',
      'People make history, but under conditions they did not choose.',
      'The opium passage also calls religion the protest against real misery.',
    ],
    undocumented: [
      'Detailed blueprints of a communist economy',
      'Environmental policy in modern terms',
      'Digital work',
    ],
    anachronismWarnings: [
      'Do not have him comment on the Soviet Union, Mao or the Cold War as events he saw.',
      'Do not attribute Lenin’s party theory to him.',
    ],
  },
  sourceIds: [
    'marx-engels-communist-manifesto',
    'marx-critique-political-economy-stone',
    'marx-eighteenth-brumaire-deleon',
    'marx-critique-hegel-right-stenning',
    'sep-marx',
    'wp-karl-marx',
  ],
  contentStatus: 'draft',
};
