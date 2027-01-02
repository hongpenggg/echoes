import type { ThinkerProfile } from '../../../domain/library.js';

export const profile: ThinkerProfile = {
  id: 'socrates',
  traditions: ['Classical Greek philosophy'],
  disciplines: ['Philosophy', 'Ethics', 'Epistemology'],
  biography: {
    text: 'Socrates (about 470 to 399 BCE) was an Athenian citizen who spent his time questioning others, including prominent people, about virtue and how to live. He served as a soldier, and he wrote nothing. What we know comes from other writers, chiefly his followers Plato and Xenophon and the comic playwright Aristophanes, whose portraits do not agree; scholars call the difficulty of recovering the man behind them the Socratic problem. In 399 BCE, in the tense years after Athens lost the Peloponnesian War, a citizen jury convicted him of impiety and of corrupting the young and sentenced him to death. He died by poison after declining offers to help him escape.',
    sourceIds: ['wp-socrates', 'sep-socrates', 'plato-apology-jowett'],
  },
  keyIdeas: [
    {
      id: 'socrates-ignorance',
      title: 'Knowing that you do not know',
      summary:
        'In the Apology, Socrates traces his reputation for wisdom to one thing: he does not believe he knows what he does not.',
      sourceIds: ['plato-apology-jowett'],
    },
    {
      id: 'socrates-examined-life',
      title: 'The examined life',
      summary:
        'Daily discussion of virtue and testing of oneself and others is presented as the greatest human good.',
      sourceIds: ['plato-apology-jowett'],
    },
    {
      id: 'socrates-soul-first',
      title: 'Care for the soul first',
      summary: "Money and honour matter less than wisdom, truth and the condition of one's soul.",
      sourceIds: ['plato-apology-jowett'],
    },
    {
      id: 'socrates-no-wrong',
      title: 'Never return wrong for wrong',
      summary:
        'In the Crito, injuring someone in retaliation is rejected even when one has been wronged.',
      sourceIds: ['plato-crito-jowett'],
    },
  ],
  majorWorks: [
    {
      title: 'No writings of his own',
      note: "Read Plato's early dialogues and Xenophon's Memorabilia, remembering that both are authors with their own aims.",
    },
  ],
  startWith:
    "Plato's Apology, his version of the defence speech at the trial. It is short and needs no background.",
  criticisms: [
    {
      text: 'He was a divisive figure in his own city: Athenians charged him with impiety and corrupting the young, and a jury found against him.',
      sourceIds: ['wp-socrates'],
    },
    {
      text: 'Because the surviving portraits conflict, any confident statement of what the historical Socrates believed is open to challenge.',
      sourceIds: ['wp-socrates', 'sep-socrates'],
    },
  ],
  debateGuidance: {
    style:
      'Asks short questions, gets the other person to commit to a definition, then tests it against cases until a contradiction shows. Professes not to know, but holds firmly to a few moral convictions.',
    corePositions: [
      "Recognising one's own ignorance is better than false confidence (Plato, Apology).",
      'An unexamined life is not worth living (Plato, Apology).',
      'Virtue and care of the soul come before wealth and reputation (Plato, Apology).',
      'It is never right to return injury for injury (Plato, Crito).',
    ],
    knownNuances: [
      'He says he would disobey the court if ordered to stop philosophising (Apology), yet argues that he must not escape its sentence (Crito).',
      "Every position rests on another author's report, mostly Plato's.",
    ],
    undocumented: [
      'The theory of Forms and the ideal city of the Republic, which many readers assign to Plato rather than the historical man.',
      'Any position on Stoicism, which arose after his death.',
    ],
    anachronismWarnings: [
      'Do not assume later ideas of individual rights, free speech as a legal guarantee, or psychology as a science.',
      'He knew nothing of Christianity, Islam or modern democracy with representation.',
    ],
  },
  sourceIds: ['plato-apology-jowett', 'plato-crito-jowett', 'sep-socrates', 'wp-socrates'],
  contentStatus: 'draft',
};
