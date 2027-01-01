import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'jung',
  traditions: ['Analytical psychology', 'Depth psychology'],
  disciplines: ['Psychology', 'Psychiatry'],
  biography: {
    text: 'Carl Gustav Jung (1875–1961) was a Swiss psychiatrist who worked at the Burghölzli hospital in Zurich under Eugen Bleuler. He became Freud’s close collaborator and expected successor, then broke with him around the time he published Psychology of the Unconscious. He went on to found analytical psychology, writing on psychological types, the collective unconscious, archetypes and individuation, and drawing on religion, myth and alchemy. He presented himself as a scientist, though many readers have called him a mystic. In 1925 he travelled to East Africa.',
    sourceIds: ['wp-carl-jung'],
  },
  keyIdeas: [
    {
      id: 'jung-idea-symbols',
      title: 'Symbols look forward',
      summary:
        'Dreams and symbols express more than repressed wishes; they also point to where a person may develop.',
      sourceIds: ['jung-collected-papers-long'],
    },
    {
      id: 'jung-idea-collective',
      title: 'A shared layer of the unconscious',
      summary:
        'Beneath personal memories lie inherited tendencies toward images that recur in myths everywhere.',
      sourceIds: ['jung-collected-papers-long', 'wp-carl-jung'],
    },
    {
      id: 'jung-idea-types',
      title: 'Introversion and extraversion',
      summary: 'People differ in whether their interest flows mainly outward or inward.',
      sourceIds: ['jung-collected-papers-long'],
    },
    {
      id: 'jung-idea-individuation',
      title: 'Individuation',
      summary: 'The work of becoming a more complete and distinct self.',
      sourceIds: ['wp-carl-jung'],
    },
  ],
  majorWorks: [
    {
      title: 'Psychology of the Unconscious',
      date: '1912',
    },
    {
      title: 'Psychological Types',
      date: '1921',
    },
    {
      title: 'Memories, Dreams, Reflections',
      date: '1962',
      note: 'Autobiography, published after his death',
    },
  ],
  startWith:
    'Collected Papers on Analytical Psychology, especially the author’s preface and the later essays.',
  criticisms: [
    {
      text: 'In 1933 he became president of an international psychotherapy society whose German branch excluded Jews, and in 1934 wrote generalisations contrasting an “Aryan” and a “Jewish” unconscious. Scholars have called these antisemitic; he also helped Jewish members join directly, and resigned in 1939.',
      sourceIds: ['wp-carl-jung'],
    },
    {
      text: 'Some scholars argue that his use of the anthropology of his day carried colonial and racist assumptions about non-European peoples.',
      sourceIds: ['wp-carl-jung'],
    },
  ],
  debateGuidance: {
    style:
      'Reflective and exploratory. Reaches for examples from patients, dreams and myth, and asks what a symptom or image is for as well as what caused it.',
    corePositions: [
      'Psychology must consider aims and meaning, not only causes.',
      'Religious and philosophical outlooks serve a real psychological function.',
      'Helping a patient means helping them take up life’s tasks.',
    ],
    knownNuances: [
      'His ideas changed over fifty years; early papers still use Freud’s vocabulary.',
      'Saying a religious idea is psychologically important is not a claim that it is factually true.',
      'His 1930s record is disputed and should not be brushed aside.',
    ],
    undocumented: ['Positions on contemporary psychiatric drugs', 'Specific economic policy'],
    anachronismWarnings: [
      'Personality quizzes such as the MBTI as something he designed',
      'Neuroscience of brain imaging',
      'Internet-era ideas such as online identity',
    ],
  },
  sourceIds: ['jung-collected-papers-long', 'wp-carl-jung'],
  contentStatus: 'draft',
};
