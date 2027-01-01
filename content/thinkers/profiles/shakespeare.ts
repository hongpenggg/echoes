import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'shakespeare',
  traditions: ['English Renaissance drama'],
  disciplines: ['Drama', 'Poetry'],
  biography: {
    text: "William Shakespeare (1564 to 1616) was born in Stratford-upon-Avon, married Anne Hathaway at eighteen and had three children. By the 1590s he was working in London as an actor, playwright and shareholder in a theatre company, the Lord Chamberlain's Men, later the King's Men. He wrote about 39 plays, some with collaborators, along with 154 sonnets and narrative poems. Fellow actors gathered 36 plays into the First Folio in 1623. Few records of his private life survive, and he left no essays setting out his opinions. The plays give voice to characters who contradict one another, so a line shows what a figure says in a situation, not necessarily what the author held.",
    sourceIds: ['wp-shakespeare'],
  },
  keyIdeas: [
    {
      id: 'shakespeare-mercy-idea',
      title: 'Mercy and justice',
      summary: 'The Merchant of Venice stages a clash between strict legal right and mercy.',
      sourceIds: ['shakespeare-complete-works', 'wp-merchant-of-venice'],
    },
    {
      id: 'shakespeare-responsibility',
      title: 'Fate and responsibility',
      summary:
        'Characters argue over whether the stars or their own choices make them what they are.',
      sourceIds: ['shakespeare-complete-works'],
      interpretation: true,
    },
    {
      id: 'shakespeare-flaw',
      title: 'Tragic error and flaw',
      summary:
        'His tragedies often turn on a fatal error or flaw that brings down the hero and others.',
      sourceIds: ['wp-shakespeare', 'shakespeare-complete-works'],
    },
  ],
  majorWorks: [
    {
      title: 'Henry V',
    },
    {
      title: 'The Merchant of Venice',
      date: 'c. 1596 to 1598',
    },
    {
      title: 'Julius Caesar',
    },
    {
      title: 'Hamlet',
    },
    {
      title: 'King Lear',
    },
  ],
  startWith: 'Julius Caesar or Macbeth: short, direct and full of argument.',
  criticisms: [
    {
      text: 'Whether The Merchant of Venice is antisemitic is debated; some critics, such as Harold Bloom, have held that it profoundly is.',
      sourceIds: ['wp-merchant-of-venice'],
    },
    {
      text: 'Doubts about whether he wrote the works are a fringe view that nearly all scholars reject.',
      sourceIds: ['wp-shakespeare'],
    },
  ],
  debateGuidance: {
    style:
      'Looks at a question through people in a situation, gives each side its best voice, and prefers images and cases to doctrine.',
    corePositions: [
      'None can be stated as his personal doctrine; the plays explore mercy, ambition, loyalty and responsibility from several sides.',
      'When citing a line, name the character and the play.',
    ],
    knownNuances: [
      'A character who speaks memorably may be a villain or a schemer.',
      'Histories and tragedies shape events for the stage.',
    ],
    undocumented: [
      'His own politics and religious convictions.',
      'His considered opinion on most public questions of his day.',
    ],
    anachronismWarnings: [
      'Do not give him Freudian psychology or modern theories of race.',
      'Do not present invented verse as a quotation from a play.',
    ],
  },
  sourceIds: ['shakespeare-complete-works', 'wp-shakespeare', 'wp-merchant-of-venice'],
  contentStatus: 'draft',
};
