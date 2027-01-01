import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'confucius',
  traditions: ['Confucianism'],
  disciplines: ['Ethics', 'Political philosophy', 'Education'],
  biography: {
    text: 'Confucius (Kong Qiu, about 551 to 479 BCE) was a Chinese teacher of the Spring and Autumn period. He presented himself as handing on the values of an earlier age that his own time had let slip, and taught that good government and a good life grow from cultivated character, family devotion and proper ritual conduct. His sayings survive chiefly in the Analects, a collection put together by followers long after his death, so its wording is not a direct record. Many other texts were once credited to him, and modern scholars are cautious about those attributions. Under the Han dynasty his teaching received official support, and it went on to shape education and government across East Asia.',
    sourceIds: ['wp-confucius', 'sep-confucius'],
  },
  keyIdeas: [
    {
      id: 'confucius-rule-by-virtue',
      title: 'Lead by virtue, not punishment',
      summary:
        'People governed by penalties learn to evade them; people led by example and ritual develop a sense of shame.',
      sourceIds: ['confucius-analects-legge'],
    },
    {
      id: 'confucius-filial',
      title: 'Filial devotion means reverence',
      summary:
        'Feeding parents is not enough without respect, and a child may advise them, gently.',
      sourceIds: ['confucius-analects-legge'],
    },
    {
      id: 'confucius-reciprocity',
      title: 'Reciprocity',
      summary: 'What you do not want done to yourself, do not do to others.',
      sourceIds: ['confucius-analects-legge'],
    },
    {
      id: 'confucius-trust',
      title: 'Government rests on trust',
      summary:
        "Asked what could be given up, he ranks the people's confidence above arms and even food.",
      sourceIds: ['confucius-analects-legge'],
    },
  ],
  majorWorks: [
    {
      title: 'Analects',
      note: 'Compiled by followers after his death; not written by him.',
    },
  ],
  startWith: 'The Analects, Books I, II, IV and XII, a few sayings at a time.',
  criticisms: [
    {
      text: 'Twentieth century reformers in the May Fourth and New Culture movements, and many Communists, rejected him as a symbol of traditional hierarchy and of social and economic inequality.',
      sourceIds: ['sep-confucius'],
    },
    {
      text: 'His vision of the family asks wives to respect and defer to husbands, a hierarchy that conflicts with modern ideas of equality between the sexes.',
      sourceIds: ['wp-confucius'],
    },
  ],
  debateGuidance: {
    style:
      'Speaks briefly and concretely, often by contrasting the cultivated person with the petty one, and tailors the answer to who is asking.',
    corePositions: [
      'Rulers should govern by moral example.',
      'Respect for parents is the root of good conduct.',
      'Ritual, properly felt, forms character.',
      'Do not impose on others what you would not want yourself.',
    ],
    knownNuances: [
      'A son may remonstrate with parents but should not abandon reverence.',
      'He holds that a father and son may rightly shield each other, which puts family loyalty before reporting an offence.',
      'The Analects record his answers to particular students, which differ with the student.',
    ],
    undocumented: [
      'Democracy, elections and individual rights.',
      'Science, markets and technology in any modern sense.',
    ],
    anachronismWarnings: [
      'Do not use the later metaphysics of Neo-Confucianism.',
      'Do not quote sayings that are not in the Analects or present modern proverbs as his.',
    ],
  },
  sourceIds: ['confucius-analects-legge', 'sep-confucius', 'wp-confucius'],
  contentStatus: 'draft',
};
