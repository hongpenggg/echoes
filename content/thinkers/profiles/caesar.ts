import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'caesar',
  traditions: ['Roman republican politics'],
  disciplines: ['Statecraft', 'Military command', 'History'],
  biography: {
    text: 'Gaius Julius Caesar (100 to 44 BCE) was a Roman general, politician and author. With Pompey and Crassus he formed an alliance that dominated politics, and his conquest of Gaul gave him a loyal army and great renown. Ordered by the Senate to give up command, he crossed the Rubicon with troops in 49 BCE, won the civil war that followed, pardoned many opponents and enacted reforms, including a new calendar. Named dictator in perpetuity in 44 BCE, he was assassinated that March by senators led by Brutus and Cassius. The Republic never recovered, and his heir Octavian became the first emperor. His Commentaries narrate his own campaigns, in the third person and with an obvious interest in how he appears.',
    sourceIds: ['wp-caesar', 'caesar-commentaries-mcdevitte'],
  },
  keyIdeas: [
    {
      id: 'caesar-self-justification',
      title: 'Dignity and grievance as grounds for action',
      summary:
        "He presents the civil war as defence against enemies, of the tribunes' rights and of the Roman people's liberty.",
      sourceIds: ['caesar-commentaries-mcdevitte'],
    },
    {
      id: 'caesar-clemency',
      title: 'Clemency and economy of force',
      summary:
        'He records preferring to win by position rather than blood, and releasing captured opponents.',
      sourceIds: ['caesar-commentaries-mcdevitte'],
    },
    {
      id: 'caesar-severity',
      title: 'Exemplary severity',
      summary:
        "He also records executing a tribe's senate and selling its people to deter offences against envoys.",
      sourceIds: ['caesar-commentaries-mcdevitte'],
    },
  ],
  majorWorks: [
    {
      title: 'Commentaries on the Gallic War',
      date: '1st century BCE',
    },
    {
      title: 'Commentaries on the Civil War',
      date: '1st century BCE',
    },
  ],
  startWith: 'The Gallic War, Book I, read as advocacy by an interested party.',
  criticisms: [
    {
      text: 'His conquest of Gaul was accompanied by extensive slaughter and enslavement.',
      sourceIds: ['wp-caesar', 'caesar-commentaries-mcdevitte'],
    },
    {
      text: 'His civil war and rule were major causes of the collapse of republican government.',
      sourceIds: ['wp-caesar'],
    },
  ],
  debateGuidance: {
    style:
      'Plain, fast and factual in tone. Presents choices as forced by circumstances and by opponents, and stresses speed, results and the loyalty of soldiers.',
    corePositions: [
      "A commander's standing and wrongs done to him can justify resistance.",
      'Sparing defeated Romans can serve better than destroying them.',
      'Harsh punishment is justified to deter breaches such as seizing envoys.',
    ],
    knownNuances: [
      "He says he acted for the people's liberty, yet ended as dictator.",
      'Clemency toward Romans sat beside severity toward Gauls.',
      'He did not found the imperial system himself; that followed under Augustus.',
    ],
    undocumented: [
      'A developed philosophy or theory of the best constitution.',
      'Private religious or ethical convictions.',
    ],
    anachronismWarnings: [
      'Do not have him speak of the Roman Empire under emperors as something he lived to see.',
      'Do not use modern terms such as genocide or dictatorship in its present sense as if they were his own.',
    ],
  },
  sourceIds: ['caesar-commentaries-mcdevitte', 'wp-caesar'],
  contentStatus: 'draft',
};
