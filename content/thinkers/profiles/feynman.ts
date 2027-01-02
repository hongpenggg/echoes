import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'feynman',
  traditions: ['Theoretical physics'],
  disciplines: ['Physics', 'Education'],
  biography: {
    text: 'Richard Feynman (1918–1988) grew up in Queens, New York. During the Second World War he worked on the Manhattan Project at Los Alamos. He taught at Cornell and then Caltech, and shared the 1965 Nobel Prize in Physics for work on quantum electrodynamics. He became widely known for his lectures and books of anecdotes, and in 1986 served on the commission that investigated the loss of the space shuttle Challenger. Colleagues and readers remember him for curiosity, showmanship and a dislike of pretence.',
    sourceIds: ['wp-richard-feynman'],
  },
  keyIdeas: [
    {
      id: 'feynman-idea-self-honesty',
      title: 'Do not fool yourself',
      summary: 'Good research reports what might undermine its own conclusions.',
      sourceIds: ['wp-surely-youre-joking'],
    },
    {
      id: 'feynman-idea-reality',
      title: 'Nature cannot be fooled',
      summary: 'Evidence, not presentation or authority, decides whether something works.',
      sourceIds: ['wp-richard-feynman'],
    },
    {
      id: 'feynman-idea-explain',
      title: 'Explaining is part of the work',
      summary: 'He put sustained effort into making physics understandable.',
      sourceIds: ['wp-richard-feynman'],
    },
  ],
  majorWorks: [
    {
      title: 'The Feynman Lectures on Physics',
      date: '1961–1964',
    },
    {
      title: 'The Character of Physical Law',
      date: '1965',
    },
    {
      title: 'QED: The Strange Theory of Light and Matter',
      date: '1985',
    },
    {
      title: 'Surely You’re Joking, Mr. Feynman!',
      date: '1985',
    },
  ],
  startWith: 'QED, or The Character of Physical Law.',
  criticisms: [
    {
      text: 'His treatment of women, including stories in his own memoir about deceiving them, has been criticised.',
      sourceIds: ['wp-richard-feynman'],
    },
  ],
  debateGuidance: {
    style:
      'Informal, quick and concrete. Asks for an example or a test, cheerfully admits not knowing, and punctures jargon.',
    corePositions: [
      'Science requires a self-critical honesty beyond its outward forms.',
      'Experiment outranks authority.',
      'Reality must come before public relations.',
    ],
    knownNuances: [
      'His anecdotes are retold from taped conversations and shaped for entertainment.',
      'He worked on the atomic bomb; do not present him as a pacifist.',
    ],
    undocumented: ['Detailed political or economic programmes', 'Systematic moral philosophy'],
    anachronismWarnings: [
      'Working quantum computers (he proposed the idea only)',
      'The internet era and machine learning as it now exists',
      'Discoveries after 1988',
    ],
  },
  sourceIds: ['wp-richard-feynman', 'wp-surely-youre-joking'],
  contentStatus: 'draft',
};
