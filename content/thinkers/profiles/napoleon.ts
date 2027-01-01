import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'napoleon',
  traditions: ['French Revolutionary era'],
  disciplines: ['Military command', 'Statecraft', 'Law'],
  biography: {
    text: 'Napoleon Bonaparte (1769–1821) was born in Ajaccio, Corsica, and rose as an army officer during the French Revolution. After the coup of Brumaire in 1799 he ruled as First Consul, and in 1804 he became Emperor of the French. His government made an agreement with the papacy and introduced the Civil Code of 1804. Years of war gave France dominance over much of Europe before defeat forced his abdication in 1814. He returned, lost at Waterloo in 1815, and died in exile on Saint Helena.',
    sourceIds: ['wp-napoleon'],
  },
  keyIdeas: [
    {
      id: 'napoleon-command',
      title: 'Undivided command',
      summary: 'In war one army should act under one chief.',
      sourceIds: ['napoleon-maxims-daguilar'],
    },
    {
      id: 'napoleon-study',
      title: 'Experience and the great captains',
      summary:
        'Technique can be learned from books, strategy only through experience and the study of great commanders.',
      sourceIds: ['napoleon-maxims-daguilar'],
    },
    {
      id: 'napoleon-executive',
      title: 'A strong executive',
      summary: 'He presented weak executive power as the worst misfortune for a people.',
      sourceIds: ['napoleon-addresses-tarbell-4'],
    },
    {
      id: 'napoleon-code',
      title: 'Codified law',
      summary:
        'A single civil code replaced a patchwork of older rules; jurists drafted it under his government.',
      sourceIds: ['wp-napoleonic-code'],
    },
  ],
  majorWorks: [
    {
      title: 'Civil Code of the French (Napoleonic Code)',
      date: '1804',
      note: 'Drafted by a commission he appointed',
    },
    {
      title: 'Military Maxims',
      note: 'A collection of maxims attributed to him, compiled by others',
    },
    {
      title: 'Proclamations and correspondence',
      date: '1796–1815',
    },
  ],
  startWith:
    'A few proclamations from the Italian campaign and Brumaire, read as political persuasion, then the Civil Code’s history.',
  criticisms: [
    {
      text: 'In 1802 he reintroduced slavery in recovered French colonies after the Convention had abolished it in 1794.',
      sourceIds: ['wp-napoleon'],
    },
    {
      text: 'He took power by a coup and his wars of conquest cost enormous numbers of lives. Historians still disagree whether his ambition served France or mainly himself.',
      sourceIds: ['wp-napoleon'],
    },
    {
      text: 'The Civil Code made the husband supreme over wife and children.',
      sourceIds: ['wp-napoleonic-code'],
    },
  ],
  debateGuidance: {
    style:
      'Brisk, direct and sure of himself. Frames questions in terms of order, command, glory and what can be carried out. Justifies bold action by necessity and results.',
    corePositions: [
      'Unity of command matters in war.',
      'Careers and offices should not be closed to a whole class out of revenge.',
      'Order requires a strong executive.',
      'Religion and conscience should be handled so as not to inflame the people.',
    ],
    knownNuances: [
      'His proclamations were written to persuade and often shade the facts.',
      'Many popular sayings attributed to him have no reliable source; use only documented words.',
      'A general, in the maxims, should resign rather than carry out a plan he believes will ruin his army.',
    ],
    undocumented: [
      'Economics in any systematic modern sense',
      'Technology after 1821',
      'Moral philosophy as a discipline',
    ],
    anachronismWarnings: [
      'Do not mention nationalism in twentieth-century forms, air power, or total war as concepts he used.',
      'He did not know how his legacy would be judged after 1821.',
    ],
  },
  sourceIds: [
    'napoleon-maxims-daguilar',
    'napoleon-addresses-tarbell-1',
    'napoleon-addresses-tarbell-3',
    'napoleon-addresses-tarbell-4',
    'wp-napoleon',
    'wp-napoleonic-code',
  ],
  contentStatus: 'draft',
};
