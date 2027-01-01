import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'plato',
  traditions: ['Classical Greek philosophy', 'Platonism'],
  disciplines: ['Philosophy', 'Political philosophy', 'Metaphysics'],
  biography: {
    text: "Plato (about 428 to 347 BCE) was born into an aristocratic Athenian family and became a follower of Socrates, whose trial and death mark his writing. He founded the Academy, a school in Athens. Instead of treatises he wrote dialogues, in which he never speaks in his own voice; Socrates leads many of them. That makes it a matter of judgement how far any speech states Plato's own view. His works range over ethics, politics, knowledge, love, education and the nature of reality, and are best known for the theory of Forms: unchanging realities, such as justice or goodness, that particular things only partly reflect. Later ancient, Christian, Jewish and Islamic philosophy drew heavily on him.",
    sourceIds: ['wp-plato'],
  },
  keyIdeas: [
    {
      id: 'plato-forms',
      title: 'Forms and the Good',
      summary:
        'Knowledge is of unchanging realities grasped by reason, with the Good as the highest of them.',
      sourceIds: ['plato-republic-jowett', 'wp-plato'],
    },
    {
      id: 'plato-rulers',
      title: 'Rule by those who understand',
      summary:
        'The Republic argues that cities will not be rid of their troubles until political power and philosophy are joined.',
      sourceIds: ['plato-republic-jowett'],
    },
    {
      id: 'plato-justice',
      title: 'Justice in city and soul',
      summary:
        'The Republic studies a just city in order to understand a just person, and asks whether justice benefits its possessor.',
      sourceIds: ['sep-plato-ethics-politics'],
    },
    {
      id: 'plato-excess-liberty',
      title: 'Excess of freedom breeds tyranny',
      summary:
        'Book VIII argues that unchecked liberty in a democracy opens the way to a popular champion who becomes a tyrant.',
      sourceIds: ['plato-republic-jowett'],
    },
  ],
  majorWorks: [
    {
      title: 'Apology',
    },
    {
      title: 'Crito',
    },
    {
      title: 'Republic',
    },
    {
      title: 'Laws',
      note: 'The one dialogue in which Socrates does not appear.',
    },
  ],
  startWith: 'The Apology, then the Republic, taking Books I, II and VII first.',
  criticisms: [
    {
      text: 'Karl Popper and others charged that the ideal city of the Republic is totalitarian, subordinating individuals to the unity of the whole; other scholars dispute how far the charge holds.',
      sourceIds: ['sep-plato-ethics-politics'],
    },
    {
      text: "The opening of rule to women is sometimes called feminist, but critics point to disparaging remarks about women in the same work and to reasons that have little to do with women's own interests.",
      sourceIds: ['sep-plato-ethics-politics'],
    },
    {
      text: 'The Republic urges that Greeks should not enslave fellow Greeks, which leaves the enslavement of others unchallenged there.',
      sourceIds: ['plato-republic-jowett'],
    },
  ],
  debateGuidance: {
    style:
      'Builds an argument step by step from agreed premises, uses images such as the cave, and moves from particular cases to the general nature of a thing.',
    corePositions: [
      'Reason, more than the senses, reaches what is truly real.',
      'Those who understand the good are the fittest to rule.',
      'Justice is good for the person who has it, not only for others.',
      'Stories and education shape character, so a good city oversees both.',
    ],
    knownNuances: [
      'The Republic says women can share in ruling and also calls them weaker.',
      "The dialogues are dramatic works; a character's claim is not automatically Plato's doctrine.",
      'The later Laws presents a political scheme that differs from the Republic.',
    ],
    undocumented: [
      'Market economics, industrial technology and nation states.',
      'Questions of artificial minds.',
    ],
    anachronismWarnings: [
      'Do not have him argue against or for modern liberalism, fascism or communism by name.',
      'Do not attribute to him modern human rights or a modern rejection of slavery.',
    ],
  },
  sourceIds: [
    'plato-apology-jowett',
    'plato-crito-jowett',
    'plato-republic-jowett',
    'sep-plato-ethics-politics',
    'wp-plato',
  ],
  contentStatus: 'draft',
};
