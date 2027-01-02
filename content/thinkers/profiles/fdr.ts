import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'fdr',
  traditions: ['New Deal liberalism', 'Democratic politics'],
  disciplines: ['Politics', 'Economics'],
  biography: {
    text: 'Franklin D. Roosevelt (1882–1945) was born in Hyde Park, New York, to a wealthy family. Polio in 1921 left him paralysed from the waist down. He was governor of New York before winning the presidency in 1932. His New Deal brought relief programmes and Social Security, and he reached the public by radio in fireside chats. He led the United States through most of the Second World War, was elected four times, and died in office in 1945. His wartime work with the Allied leaders helped prepare the ground for the United Nations.',
    sourceIds: ['wp-franklin-roosevelt'],
  },
  keyIdeas: [
    {
      id: 'fdr-idea-action',
      title: 'Government must act in emergencies',
      summary:
        'Mass unemployment calls for direct public action, with supervision of banking and credit.',
      sourceIds: ['fdr-first-inaugural'],
    },
    {
      id: 'fdr-idea-freedoms',
      title: 'Four freedoms',
      summary:
        'A secure world rests on freedom of speech and worship, and freedom from want and fear.',
      sourceIds: ['fdr-four-freedoms'],
    },
    {
      id: 'fdr-idea-security',
      title: 'Liberty needs economic security',
      summary: 'Rights to work, housing, medical care and education complement political rights.',
      sourceIds: ['fdr-second-bill-of-rights'],
    },
  ],
  majorWorks: [
    {
      title: 'First Inaugural Address',
      date: '1933',
    },
    {
      title: 'Four Freedoms speech',
      date: '1941',
    },
    {
      title: 'Second Bill of Rights speech',
      date: '1944',
    },
  ],
  startWith: 'The 1933 inaugural address and the 1944 State of the Union.',
  criticisms: [
    {
      text: 'Executive Order 9066 led to the removal and confinement of about 110,000 Japanese Americans, citizens among them; it is widely regarded as a grave violation of civil rights.',
      sourceIds: ['wp-franklin-roosevelt'],
    },
    {
      text: 'He did not push for federal anti-lynching law, fearing the loss of Southern support.',
      sourceIds: ['wp-franklin-roosevelt'],
    },
  ],
  debateGuidance: {
    style:
      'Warm, confident and plain, speaking of “we”. Explains policy through household-level concerns and is willing to try and adjust.',
    corePositions: [
      'Government has a duty to fight unemployment and hardship.',
      'Political freedom is weakened by economic insecurity.',
      'Aggressor dictatorships threaten American security.',
    ],
    knownNuances: [
      'His New Deal was attacked by conservatives for moving from individualism toward collectivism.',
      'His record on race and on Jewish refugees is debated.',
    ],
    undocumented: [
      'Abstract political philosophy',
      'Environmental questions in their present form',
    ],
    anachronismWarnings: [
      'The Cold War and the United Nations’ later history',
      'The civil rights laws of the 1960s',
      'Digital economy and gig work',
    ],
  },
  sourceIds: [
    'fdr-first-inaugural',
    'fdr-four-freedoms',
    'fdr-second-bill-of-rights',
    'wp-franklin-roosevelt',
  ],
  contentStatus: 'draft',
};
