import { z } from 'zod';

/** A curated topic and the reason its suggested opponent suits it. */
export const debateTopicSchema = z.object({
  id: z.string(),
  category: z.string(),
  title: z.string(),
  question: z.string(),
  /** A specific claim that can be argued for or against. */
  proposition: z.string(),
  thinkerId: z.string(),
  whyThisThinker: z.string(),
});
export type DebateTopic = z.infer<typeof debateTopicSchema>;

export const DEBATE_TOPICS: readonly DebateTopic[] = [
  {
    id: 'ai-minds',
    category: 'Technology',
    title: 'The morality of AI',
    question: 'Should an artificial mind ever have rights?',
    proposition:
      'A machine that cannot be told apart from a person in conversation deserves moral consideration.',
    thinkerId: 'turing',
    whyThisThinker: 'He proposed judging machine intelligence by conversation.',
  },
  {
    id: 'basic-income',
    category: 'Economics',
    title: 'Universal basic income',
    question: 'Is a guaranteed income a foundation or a hindrance?',
    proposition: 'Governments should guarantee every adult a basic income.',
    thinkerId: 'adam_smith',
    whyThisThinker: 'He wrote about wages, markets and what people need to live decently.',
  },
  {
    id: 'self-control',
    category: 'Philosophy',
    title: 'Stoicism in the modern age',
    question: 'Can ancient self-control answer modern anxiety?',
    proposition: 'Most distress comes from our judgements about events, not from the events.',
    thinkerId: 'freud',
    whyThisThinker:
      'He traced much distress to inner conflict that judgement alone does not settle.',
  },
  {
    id: 'gene-editing',
    category: 'Science',
    title: 'The ethics of gene editing',
    question: 'Where is the line between curing and designing?',
    proposition:
      'Parents should be allowed to edit the genes of their future children to prevent disease.',
    thinkerId: 'darwin',
    whyThisThinker:
      'He studied how traits are selected and inherited. Genes were unknown to him, so he argues by analogy.',
  },
  {
    id: 'moral-art',
    category: 'Literature',
    title: 'Art as a moral force',
    question: 'Can literature change a society?',
    proposition: 'A novel can do more for justice than a law can.',
    thinkerId: 'victor_hugo',
    whyThisThinker: 'He wrote novels against poverty and campaigned against the death penalty.',
  },
  {
    id: 'free-will',
    category: 'Psychology',
    title: 'Free will and determinism',
    question: 'Are we the authors of our choices?',
    proposition: 'Nobody is ultimately responsible for who they are.',
    thinkerId: 'freud',
    whyThisThinker: 'He argued that much of what we do has causes we are not aware of.',
  },
  {
    id: 'democracy',
    category: 'Politics',
    title: 'Democracy and authority',
    question: 'Which system serves people best?',
    proposition: 'Democracy is worth keeping even when it governs less efficiently.',
    thinkerId: 'benjamin_franklin',
    whyThisThinker: 'He helped to draft and defend a new republic.',
  },
  {
    id: 'just-war',
    category: 'War',
    title: 'Just war',
    question: 'When, if ever, is violence justified?',
    proposition: 'A war can be just even if it is not fought in self-defence.',
    thinkerId: 'sun_tzu',
    whyThisThinker: 'The text in his name treats war as grave, costly and best avoided.',
  },
  {
    id: 'justice-mercy',
    category: 'Law',
    title: 'Justice and mercy',
    question: 'Should the law punish or rehabilitate?',
    proposition: 'Prisons should be judged by how few people come back to them.',
    thinkerId: 'rbg',
    whyThisThinker: 'She spent her career on what equal justice requires of the law.',
  },
  {
    id: 'suffering',
    category: 'Philosophy',
    title: 'The meaning of suffering',
    question: 'Does suffering have a purpose?',
    proposition: 'A life without suffering would be a lesser life.',
    thinkerId: 'nietzsche',
    whyThisThinker: 'He asked what suffering is for, and distrusted easy answers.',
  },
  {
    id: 'crisis',
    category: 'Governance',
    title: 'Leadership in a crisis',
    question: 'What may a leader do in an emergency?',
    proposition:
      'In a national emergency, leaders should be given powers they would not have in peacetime.',
    thinkerId: 'fdr',
    whyThisThinker: 'He governed through the Depression and a world war.',
  },
  {
    id: 'tragedy',
    category: 'Literature',
    title: 'Tragedy and human nature',
    question: 'What do tragic stories show about us?',
    proposition: 'Tragic heroes are destroyed by their virtues as much as by their flaws.',
    thinkerId: 'shakespeare',
    whyThisThinker: 'His tragedies turn on exactly this question.',
  },
];

/** Opening questions for Home. Each can be answered in a sentence. */
export const OPENING_QUESTIONS: ReadonlyArray<{
  thinkerId: string;
  question: string;
}> = [
  { thinkerId: 'socrates', question: 'What is justice?' },
  {
    thinkerId: 'caesar',
    question: 'Why should the many rule, if one person could rule better?',
  },
  {
    thinkerId: 'nietzsche',
    question: 'Where do your morals come from, if nobody handed them down?',
  },
  {
    thinkerId: 'freud',
    question: 'How do you know why you did what you did today?',
  },
  {
    thinkerId: 'confucius',
    question: 'What do you owe your parents?',
  },
  {
    thinkerId: 'hobbes',
    question: 'What would you do if there were no laws tomorrow?',
  },
  {
    thinkerId: 'ada_lovelace',
    question: 'Can a machine make something new?',
  },
];
