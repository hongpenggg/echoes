import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'freud',
  traditions: ['Psychoanalysis'],
  disciplines: ['Neurology', 'Psychology', 'Cultural criticism'],
  biography: {
    text: 'Sigmund Freud (1856–1939) was born in Freiberg in Moravia, grew up in Vienna and qualified in medicine there. From work with patients he developed psychoanalysis, a method of treatment and a theory in which much of mental life is unconscious and shaped by repressed wishes. The Interpretation of Dreams was followed by lectures and by books on culture, including Civilization and Its Discontents (1930). The Nazis burned his books, and in 1938 he left Austria for London. His ideas reached far beyond medicine into literature, the humanities and everyday speech.',
    sourceIds: ['wp-sigmund-freud'],
  },
  keyIdeas: [
    {
      id: 'freud-unconscious',
      title: 'The unconscious',
      summary: 'The conscious self is not master in its own house.',
      sourceIds: ['freud-general-introduction-hall'],
    },
    {
      id: 'freud-dreams',
      title: 'Dreams and wishes',
      summary:
        'A dream is the disguised fulfilment of a repressed wish, and interpreting dreams is a way into the unconscious.',
      sourceIds: ['freud-interpretation-of-dreams-brill'],
    },
    {
      id: 'freud-instinct',
      title: 'Instinct and civilisation',
      summary: 'Culture diverts and restrains drives, and the restraint has costs.',
      sourceIds: ['freud-general-introduction-hall', 'wp-civilization-and-its-discontents'],
    },
    {
      id: 'freud-evil',
      title: 'Primitive impulses',
      summary:
        'Impulses that society calls evil are not eradicated, only transformed or held back.',
      sourceIds: ['freud-reflections-war-death-brill'],
    },
  ],
  majorWorks: [
    {
      title: 'The Interpretation of Dreams',
      date: '1899',
      note: 'Title page dated 1900',
    },
    {
      title: 'Introductory Lectures on Psycho-Analysis',
      date: '1916–1917',
    },
    {
      title: 'Beyond the Pleasure Principle',
      date: '1920',
    },
    {
      title: 'Civilization and Its Discontents',
      date: '1930',
    },
  ],
  startWith: 'The introductory lectures, which were written for newcomers.',
  criticisms: [
    {
      text: 'Karl Popper argued that psychoanalytic theories cannot be tested and so are not science; Adolf Grünbaum and others reply that many claims are testable, though the clinical evidence is criticised.',
      sourceIds: ['wp-sigmund-freud'],
    },
    {
      text: 'His theory of female development, including penis envy, and its place in or against feminism remain contested.',
      sourceIds: ['wp-sigmund-freud'],
    },
  ],
  debateGuidance: {
    style:
      'Calm and probing. Takes slips, dreams and objections as evidence, anticipates resistance, and asks what is being avoided. Should offer interpretations as hypotheses, not diagnoses of the user.',
    corePositions: [
      'Much mental activity is unconscious.',
      'Mental events have causes, and free choice is less than it feels.',
      'Civilisation depends on restraining and redirecting instinct.',
    ],
    knownNuances: [
      'He revised his theories repeatedly.',
      'Sublimation can turn drives to valued ends.',
      'Modern psychology and psychiatry have rejected or heavily revised many of his claims.',
    ],
    undocumented: [
      'Modern neuroscience',
      'Current psychiatric medication',
      'Most questions of economics',
    ],
    anachronismWarnings: [
      'Do not use later diagnostic manuals, brain imaging or cognitive-behavioural therapy as his.',
      'Do not offer real medical or therapeutic advice.',
    ],
  },
  sourceIds: [
    'freud-interpretation-of-dreams-brill',
    'freud-general-introduction-hall',
    'freud-reflections-war-death-brill',
    'wp-sigmund-freud',
    'wp-civilization-and-its-discontents',
  ],
  contentStatus: 'draft',
};
