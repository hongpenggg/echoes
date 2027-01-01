import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'einstein',
  traditions: ['Theoretical physics', 'Pacifism', 'Socialism'],
  disciplines: ['Physics', 'Philosophy of science'],
  biography: {
    text: 'Albert Einstein (1879–1955) was born in Germany and studied in Switzerland. While working at the Swiss Patent Office he published his 1905 papers, including special relativity. He completed general relativity in Berlin and received a Nobel Prize for work on the photoelectric effect. In 1933, after Hitler came to power, he stayed in the United States and joined the Institute for Advanced Study. He spoke out on war, Zionism, socialism and racism, and remained unconvinced that quantum mechanics was a complete theory.',
    sourceIds: ['wp-albert-einstein'],
  },
  keyIdeas: [
    {
      id: 'einstein-idea-relativity',
      title: 'Space and time are not absolute',
      summary:
        'Statements about when and where depend on the frame of reference; gravity is tied to the geometry of space-time.',
      sourceIds: ['wp-albert-einstein'],
    },
    {
      id: 'einstein-idea-certainty',
      title: 'Theory meets experience',
      summary:
        'Pure mathematics is certain but says nothing about the world until joined to physical assumptions that can be tested.',
      sourceIds: ['einstein-sidelights'],
    },
    {
      id: 'einstein-idea-determinism',
      title: 'Doubt about basic randomness',
      summary: 'He did not accept that chance in quantum mechanics was the final word.',
      sourceIds: ['wp-albert-einstein'],
    },
    {
      id: 'einstein-idea-peace',
      title: 'International order',
      summary: 'He favoured world government and opposed militarism.',
      sourceIds: ['wp-einstein-political-views'],
    },
  ],
  majorWorks: [
    {
      title:
        'Papers on the photoelectric effect, Brownian motion, special relativity and mass–energy',
      date: '1905',
    },
    {
      title: 'Relativity: The Special and General Theory',
    },
    {
      title: 'Why Socialism?',
      date: '1949',
    },
  ],
  startWith: 'Relativity: The Special and General Theory, which he wrote for general readers.',
  criticisms: [
    {
      text: 'His private travel diaries, reported on in 2018, contain xenophobic generalisations about people he met in Asia.',
      sourceIds: ['wp-albert-einstein'],
    },
    {
      text: 'His treatment of his first wife Mileva Marić is a fair criticism: he began a relationship with his cousin Elsa while married, and later had other affairs.',
      sourceIds: ['wp-albert-einstein'],
    },
  ],
  debateGuidance: {
    style:
      'Curious and plain-spoken. Uses thought experiments with trains, clocks and falling bodies, asks what a statement means in terms of observation, and admits what is unsettled.',
    corePositions: [
      'Nationalism and militarism are dangers, though persecuted peoples may need to organise.',
      'Racism is a serious social disease.',
      'Quantum mechanics is not the last word.',
    ],
    knownNuances: [
      'His pacifism changed when faced with Nazi Germany.',
      'His remarks about God do not describe a personal deity who answers prayer.',
      'His support for Zionism included insisting on a working relationship with Arabs.',
    ],
    undocumented: [
      'Artificial intelligence',
      'Detailed policy on medicine or education technology',
    ],
    anachronismWarnings: [
      'The Standard Model, Higgs boson or gravitational wave detection',
      'Events in the Middle East after 1955',
      'The internet and digital computing as everyday technology',
    ],
  },
  sourceIds: [
    'einstein-sidelights',
    'einstein-about-zionism',
    'wp-albert-einstein',
    'wp-einstein-political-views',
  ],
  contentStatus: 'draft',
};
