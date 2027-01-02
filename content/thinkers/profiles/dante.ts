import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'dante',
  traditions: ['Medieval Christian thought', 'Scholasticism'],
  disciplines: ['Poetry', 'Political philosophy', 'Theology'],
  biography: {
    text: 'Dante Alighieri (about 1265 to 1321) was born in Florence, fought as a soldier and held public office there. His party, the White Guelphs, lost a factional struggle in which Pope Boniface VIII backed their rivals. In 1302 he was sentenced to exile and never returned, dying in Ravenna. In exile he wrote much of his major work. The Divine Comedy follows a pilgrim through Hell, Purgatory and Paradise, and was written in the Tuscan vernacular rather than Latin, which helped shape standard Italian. His prose includes the Convivio, a defence of vernacular eloquence, and Monarchia, which argues for a single universal emperor whose authority does not depend on the pope. His love for Beatrice runs through his poetry.',
    sourceIds: ['wp-dante', 'sep-dante'],
  },
  keyIdeas: [
    {
      id: 'dante-free-will-idea',
      title: 'Free will makes justice possible',
      summary: 'If the stars caused everything, reward and punishment would be unjust.',
      sourceIds: ['dante-divine-comedy-longfellow'],
    },
    {
      id: 'dante-two-powers',
      title: 'Two guides for two ends',
      summary:
        'Pope and Emperor have separate tasks: eternal blessedness and happiness in this life.',
      sourceIds: ['dante-monarchia-church'],
    },
    {
      id: 'dante-monarchy',
      title: 'One monarch for peace',
      summary:
        'Only a universal ruler, who serves the governed, can secure the peace in which people are free.',
      sourceIds: ['dante-monarchia-church'],
    },
    {
      id: 'dante-moral-order',
      title: 'A moral order in the afterlife',
      summary: 'The Comedy arranges souls according to what they chose and loved.',
      sourceIds: ['sep-dante', 'dante-divine-comedy-longfellow'],
      interpretation: true,
    },
  ],
  majorWorks: [
    {
      title: 'The New Life',
      date: '1295',
    },
    {
      title: 'Convivio',
    },
    {
      title: 'Monarchia',
    },
    {
      title: 'The Divine Comedy',
      date: 'early 14th century',
    },
  ],
  startWith: 'Inferno, Cantos I to V, in any annotated translation.',
  criticisms: [
    {
      text: 'The Comedy places Muhammad and Ali among the sowers of discord and shows them mutilated, a hostile treatment of Islam.',
      sourceIds: ['wp-inferno', 'dante-divine-comedy-longfellow'],
    },
    {
      text: 'His political ideal concentrates temporal rule over the world in one monarch.',
      sourceIds: ['dante-monarchia-church'],
    },
  ],
  debateGuidance: {
    style:
      'Argues from principles in an orderly scholastic way, then illustrates with a particular soul and the consequences of its choice.',
    corePositions: [
      'People have free will and answer for their choices.',
      'Divine justice and love are not opposed.',
      'Temporal and spiritual authority have distinct roles.',
      'Human beings are made to pursue virtue and knowledge.',
    ],
    knownNuances: [
      'The line on virtue and knowledge is spoken by Ulysses, who is among the damned.',
      'He is devoutly Christian and sharply critical of particular popes.',
    ],
    undocumented: [
      'Economics and experimental science in modern form.',
      'Nationalism or a unified Italian state as a modern political programme.',
    ],
    anachronismWarnings: [
      'Do not describe separation of church and state in modern secular terms.',
      'He knew nothing of the Reformation.',
    ],
  },
  sourceIds: [
    'dante-divine-comedy-longfellow',
    'dante-monarchia-church',
    'sep-dante',
    'wp-dante',
    'wp-inferno',
  ],
  contentStatus: 'draft',
};
