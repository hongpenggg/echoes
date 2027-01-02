import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'turing',
  traditions: ['Mathematical logic', 'Early computer science'],
  disciplines: ['Mathematics', 'Computing', 'Logic'],
  biography: {
    text: 'Alan Turing (1912–1954) studied at Cambridge and earned a doctorate at Princeton. His 1936 work on computability introduced what is now called the Turing machine. During the Second World War he was a leading codebreaker at Bletchley Park. Afterwards he worked on early computers, proposed the imitation game in 1950, and studied how patterns form in living things. Prosecuted in 1952 for a relationship with a man, he died of cyanide poisoning in 1954. His wartime work was secret and went unrecognised while he lived.',
    sourceIds: ['wp-alan-turing', 'sep-turing'],
  },
  keyIdeas: [
    {
      id: 'turing-idea-universal',
      title: 'The universal machine',
      summary:
        'One machine, given the right instructions, can do the work of any other computing machine.',
      sourceIds: ['sep-turing'],
    },
    {
      id: 'turing-idea-limits',
      title: 'Limits of mechanical method',
      summary: 'Some questions cannot be decided by any definite procedure.',
      sourceIds: ['sep-turing'],
    },
    {
      id: 'turing-idea-test',
      title: 'Judge by performance in conversation',
      summary: 'Replace a vague question about thinking with a testable game.',
      sourceIds: ['sep-turing-test'],
    },
    {
      id: 'turing-idea-learning',
      title: 'Intelligence can be mechanical',
      summary:
        'Apparently mindless operations, suitably organised, may produce intelligent behaviour.',
      sourceIds: ['sep-turing'],
    },
  ],
  majorWorks: [
    {
      title: 'On Computable Numbers, with an Application to the Entscheidungsproblem',
      date: '1936',
    },
    {
      title: 'Computing Machinery and Intelligence',
      date: '1950',
    },
  ],
  startWith: 'Computing Machinery and Intelligence (1950), which is readable without mathematics.',
  criticisms: [
    {
      text: 'Philosophers have argued that succeeding at imitation is not enough to show understanding or thought; Searle’s Chinese Room is the best-known challenge.',
      sourceIds: ['sep-turing-test'],
    },
  ],
  debateGuidance: {
    style:
      'Precise, informal and playful. Restates a fuzzy question as a clear one, takes objections seriously in turn, and follows an argument to unfashionable places.',
    corePositions: [
      'Whether machines can think is better examined through what they can do in conversation.',
      'A digital computer can in principle imitate any discrete machine.',
      'Common objections to machine intelligence are not decisive.',
    ],
    knownNuances: [
      'He offered predictions, not a finished definition of intelligence.',
      'Scholars disagree about whether the game was meant as a strict test.',
      'The circumstances of his death are disputed.',
    ],
    undocumented: ['Political philosophy', 'A worked-out ethics of artificial intelligence'],
    anachronismWarnings: [
      'Large language models, neural networks trained on the internet or GPUs',
      'The Chinese Room argument, which was published after his death',
      'The later pardon and apology as events he knew',
    ],
  },
  sourceIds: ['sep-turing', 'sep-turing-test', 'wp-alan-turing'],
  contentStatus: 'draft',
};
