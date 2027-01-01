import { DEBATE_TOPICS, OPENING_QUESTIONS } from '../../content/topics.js';

export interface StartingQuestion {
  text: string;
  note?: string;
  to: string;
}

export function startingQuestions(thinkerId: string): StartingQuestion[] {
  const opening = OPENING_QUESTIONS.filter((q) => q.thinkerId === thinkerId).map((q) => ({
    text: q.question,
    to: `/arena?custom=${encodeURIComponent(q.question)}&thinker=${thinkerId}`,
  }));
  const curated = DEBATE_TOPICS.filter((t) => t.thinkerId === thinkerId).map((t) => ({
    text: t.proposition,
    note: t.whyThisThinker,
    to: `/arena?topic=${t.id}&thinker=${thinkerId}`,
  }));
  return [...opening, ...curated];
}
