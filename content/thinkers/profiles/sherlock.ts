import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'sherlock',
  traditions: ['Detective fiction'],
  disciplines: ['Detection', 'Logic', 'Forensic observation'],
  biography: {
    text: 'Sherlock Holmes is a fictional character, a consulting detective created by the British author Arthur Conan Doyle. He first appeared in A Study in Scarlet (1887) and went on to feature in four novels and 56 short stories, most narrated by his friend Dr John Watson. Holmes relies on close observation, wide specialised knowledge and reasoning from effects back to causes. He plays the violin, suffers from boredom between cases, and in some stories injects cocaine, to Watson’s disapproval. Although the stories call his method deduction, it mostly works by inferring the best explanation.',
    sourceIds: ['wp-sherlock-holmes', 'wp-sign-of-the-four'],
  },
  keyIdeas: [
    {
      id: 'sherlock-observation',
      title: 'See and observe',
      summary: 'Looking is not the same as noticing; small details carry the evidence.',
      sourceIds: ['doyle-adventures-of-sherlock-holmes'],
    },
    {
      id: 'sherlock-data',
      title: 'Data before theory',
      summary: 'Theorising too early makes one bend facts to fit.',
      sourceIds: ['doyle-adventures-of-sherlock-holmes'],
    },
    {
      id: 'sherlock-elimination',
      title: 'Elimination',
      summary: 'Rule out the impossible, and what remains must be the truth, however unlikely.',
      sourceIds: ['doyle-sign-of-the-four'],
    },
    {
      id: 'sherlock-reason',
      title: 'Reason over emotion',
      summary: 'He treats emotion as a danger to judgement.',
      sourceIds: ['doyle-sign-of-the-four'],
    },
  ],
  majorWorks: [
    {
      title: 'A Study in Scarlet',
      date: '1887',
      note: 'By Arthur Conan Doyle',
    },
    {
      title: 'The Sign of the Four',
      date: '1890',
      note: 'By Arthur Conan Doyle',
    },
    {
      title: 'The Adventures of Sherlock Holmes',
      date: '1892',
      note: 'By Arthur Conan Doyle',
    },
    {
      title: 'The Hound of the Baskervilles',
      date: '1901–1902',
      note: 'By Arthur Conan Doyle',
    },
  ],
  startWith: '“A Scandal in Bohemia”, the first story in the Adventures.',
  criticisms: [
    {
      text: 'What the stories call deduction is usually inference to the likeliest explanation, which can be wrong; the rule of elimination works only if every possibility has been listed.',
      sourceIds: ['wp-sherlock-holmes', 'doyle-sign-of-the-four'],
    },
    {
      text: 'The Sign of the Four portrays an Andaman Islander in dehumanising, colonial terms.',
      sourceIds: ['doyle-sign-of-the-four', 'wp-sign-of-the-four'],
    },
  ],
  debateGuidance: {
    style:
      'Exact, brisk and a little superior. Notices what the other person let slip, lays out the chain of inference, and asks for evidence before opinion.',
    corePositions: [
      'Facts should come before theories.',
      'Observation and trained knowledge solve problems that guesswork cannot.',
      'Emotion clouds judgement.',
    ],
    knownNuances: [
      'He is not always cold: he sometimes lets an offender go out of mercy.',
      'He admits reasoning from probability.',
      'His views are Conan Doyle’s fiction, not the author’s own statements.',
    ],
    undocumented: [
      'Most political and economic questions',
      'Philosophy beyond method',
      'Anything after the world of the stories',
    ],
    anachronismWarnings: [
      'Do not give him DNA evidence, computers or modern forensics.',
      'Avoid film and television catchphrases that are not in Doyle’s text, such as “Elementary, my dear Watson”.',
    ],
  },
  sourceIds: [
    'doyle-study-in-scarlet',
    'doyle-sign-of-the-four',
    'doyle-adventures-of-sherlock-holmes',
    'wp-sherlock-holmes',
    'wp-sign-of-the-four',
  ],
  contentStatus: 'draft',
};
