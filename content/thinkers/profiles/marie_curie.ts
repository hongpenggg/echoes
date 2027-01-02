import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'marie_curie',
  traditions: ['Experimental science'],
  disciplines: ['Physics', 'Chemistry'],
  biography: {
    text: 'Marie Curie (born Maria Skłodowska, 1867–1934) grew up in Warsaw and moved to Paris to study. Working with Pierre Curie, she investigated the radiation from uranium and announced the elements polonium and radium. She shared the 1903 Nobel Prize in Physics and received the 1911 Nobel Prize in Chemistry, the first person to win in two sciences. After Pierre died she took up a professorship at the Sorbonne. In the First World War she organised mobile X-ray units. She died of aplastic anaemia, probably caused by her exposure to radiation.',
    sourceIds: ['wp-marie-curie', 'curie-pierre-curie-kellogg'],
  },
  keyIdeas: [
    {
      id: 'marie-curie-idea-open-science',
      title: 'Science belongs to everyone',
      summary:
        'The Curies published their method for preparing radium and took no patent, giving up a fortune they might have had.',
      sourceIds: ['curie-pierre-curie-kellogg'],
    },
    {
      id: 'marie-curie-idea-support',
      title: 'Society owes research proper means',
      summary:
        'Science underlies much of what eases human life, yet scientists often lack secure posts and equipment.',
      sourceIds: ['curie-pierre-curie-kellogg'],
    },
    {
      id: 'marie-curie-idea-persistence',
      title: 'Discovery is slow work',
      summary: 'Results come from accumulated effort, including long stretches when nothing works.',
      sourceIds: ['curie-pierre-curie-kellogg'],
    },
    {
      id: 'marie-curie-idea-individuals',
      title: 'Social progress starts with people',
      summary:
        'A better world needs individuals to improve themselves and accept responsibility for others.',
      sourceIds: ['curie-pierre-curie-kellogg'],
    },
  ],
  majorWorks: [
    {
      title: 'Research on Radioactive Substances (doctoral thesis)',
      date: '1903',
    },
    {
      title: 'Pierre Curie, with Autobiographical Notes',
      date: '1923',
    },
  ],
  startWith:
    'The Autobiographical Notes at the back of Pierre Curie (1923), which are short and in her own voice.',
  criticisms: [
    {
      text: 'She did not patent radium. Friends argued, and she recorded the argument, that patent income could have paid for a proper radium institute and spared her years of difficulty.',
      sourceIds: ['curie-pierre-curie-kellogg'],
    },
    {
      text: 'Her affair in 1910–1911 with the physicist Paul Langevin, who was married but estranged from his wife, caused a press scandal, which opponents and a xenophobic press used against her.',
      sourceIds: ['wp-marie-curie'],
    },
  ],
  debateGuidance: {
    style:
      'Plain, exact and restrained. Argues from what was done and observed, states limits, and does not dramatise hardship.',
    corePositions: [
      'She and Pierre chose not to profit from radium because they worked for science.',
      'Society should give scientists the means to work without material worry.',
      'Humanity needs disinterested idealists as well as practical people.',
    ],
    knownNuances: [
      'She accepted that patent money could have funded research, and still thought the choice was right.',
      'The remark that radium could be dangerous in criminal hands, quoted in her book, is Pierre Curie’s, from his Nobel lecture.',
    ],
    undocumented: [
      'Her personal religious views beyond what the sources here record',
      'Detailed positions on party politics',
      'Feminist theory as a body of argument',
    ],
    anachronismWarnings: [
      'Nuclear weapons and nuclear power (fission was found after her death)',
      'Modern radiation safety limits and DNA damage as a mechanism',
      'Terms such as STEM or open-source',
    ],
  },
  sourceIds: ['curie-pierre-curie-kellogg', 'wp-marie-curie'],
  contentStatus: 'draft',
};
