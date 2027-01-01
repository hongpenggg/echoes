import { z } from 'zod';
import { criterionIdSchema } from './evaluation.js';
import { debateFormatIdSchema } from './formats.js';

const id = z.string().regex(/^[a-z0-9][a-z0-9-]{1,79}$/);

/** Every option carries its own explanation, so a wrong answer still teaches. */
const optionSchema = z.object({
  id,
  text: z.string().min(1),
  correct: z.boolean(),
  /** Why this is the better answer, or why it is tempting and where it fails. */
  why: z.string().min(1),
});

const exerciseBase = {
  id,
  prompt: z.string().min(1),
  /** The argument, excerpt or data being worked on. Invented examples must read as examples. */
  stimulus: z.string().optional(),
  /** The general lesson, shown after any answer. */
  takeaway: z.string().min(1),
};

/** What an exercise practises. Shown to the learner and used to vary lessons. */
export const SKILLS = {
  multiple_choice: 'Check your understanding',
  identify_part: 'Find the premise or conclusion',
  classify: 'Classify the argument',
  find_assumption: 'Find the unstated assumption',
  best_rebuttal: 'Choose the best rebuttal',
  causal: 'Does the evidence support the cause?',
  find_flaw: 'Find the flaw in the reasoning',
  evaluate_evidence: 'Weigh the evidence',
} as const;

export const choiceExerciseSchema = z
  .object({
    ...exerciseBase,
    type: z.literal('choice'),
    skill: z.enum(Object.keys(SKILLS) as [keyof typeof SKILLS]),
    options: z.array(optionSchema).min(2).max(5),
  })
  .refine((e) => e.options.filter((o) => o.correct).length === 1, 'Exactly one correct option.');

export const matchExerciseSchema = z.object({
  ...exerciseBase,
  type: z.literal('match'),
  /** Each claim pairs with the evidence that best supports it. */
  pairs: z
    .array(
      z.object({ id, left: z.string().min(1), right: z.string().min(1), why: z.string().min(1) }),
    )
    .min(3)
    .max(5),
});

/** Written answers are not graded. The learner compares theirs with a checklist and a model. */
export const writeExerciseSchema = z.object({
  ...exerciseBase,
  type: z.literal('write'),
  skill: z.enum(['rewrite', 'steelman', 'rebut', 'reflect']),
  checklist: z.array(z.string().min(1)).min(2).max(5),
  modelAnswer: z.string().min(1),
  modelNote: z.string().min(1),
});

export const exerciseSchema = z.discriminatedUnion('type', [
  choiceExerciseSchema,
  matchExerciseSchema,
  writeExerciseSchema,
]);
export type Exercise = z.infer<typeof exerciseSchema>;
export type ChoiceExercise = z.infer<typeof choiceExerciseSchema>;
export type MatchExercise = z.infer<typeof matchExerciseSchema>;
export type WriteExercise = z.infer<typeof writeExerciseSchema>;

export const readingSchema = z.object({
  title: z.string(),
  author: z.string().optional(),
  url: z.url(),
  note: z.string().optional(),
});

export const lessonSchema = z.object({
  id,
  title: z.string().min(1),
  description: z.string().min(1).max(200),
  difficulty: z.enum(['introductory', 'intermediate', 'advanced']),
  minutes: z.number().int().min(3).max(20),
  objectives: z.array(z.string()).min(1).max(4),
  /** Short paragraphs. **bold** marks a term being defined; no other markup. */
  explanation: z.array(z.string().min(1)).min(2).max(8),
  examples: z
    .array(
      z.object({
        title: z.string(),
        text: z.string(),
        analysis: z.string(),
        kind: z.enum(['example', 'counterexample']),
      }),
    )
    .min(2)
    .max(4),
  exercises: z.array(exerciseSchema).min(2).max(5),
  takeaway: z.string().min(1),
  prerequisites: z.array(id),
  practiseIn: z.object({ format: debateFormatIdSchema, why: z.string() }),
  relatedThinkerIds: z.array(z.string()),
  /** Report criteria this lesson helps with. Drives recommendations. */
  criteria: z.array(criterionIdSchema).min(1),
  reading: z.array(readingSchema),
});
export type Lesson = z.infer<typeof lessonSchema>;

export const trackSchema = z.object({
  id,
  title: z.string(),
  description: z.string(),
  /** In the order they should be taken. */
  lessons: z.array(lessonSchema).min(3),
});
export type Track = z.infer<typeof trackSchema>;

export const fallacySchema = z.object({
  id,
  name: z.string(),
  alsoKnownAs: z.array(z.string()),
  family: z.enum(['relevance', 'evidence', 'structure', 'language']),
  definition: z.string(),
  whyItFails: z.string(),
  example: z.object({ text: z.string(), analysis: z.string() }),
  /** Something that looks the same but is a reasonable move. */
  lookalike: z.object({ text: z.string(), analysis: z.string() }),
  howToRespond: z.string(),
  /** Judgement calls, including ones where the label does not apply. */
  practice: z
    .array(
      z.object({
        id,
        text: z.string(),
        /** The words the judgement rests on, copied exactly from `text`. */
        span: z.string(),
        verdict: z.enum(['applies', 'not_applicable', 'uncertain']),
        explanation: z.string(),
      }),
    )
    .min(2)
    .max(4),
});
export type FallacyEntry = z.infer<typeof fallacySchema>;

export const CHALLENGE_TYPES = {
  hidden_assumption: 'Find the hidden assumption',
  reasoning_flaw: 'Find the flaw',
  steelman: 'Steelman a position',
  rebuttal: 'Construct a rebuttal',
  correlation: 'Correlation or cause?',
  evidence: 'Weigh the evidence',
  structure: 'Find the conclusion and its premises',
  change_mind: 'What would change your mind?',
} as const;
export const dailyChallengeSchema = z.object({
  id,
  type: z.enum(Object.keys(CHALLENGE_TYPES) as [keyof typeof CHALLENGE_TYPES]),
  title: z.string(),
  exercise: exerciseSchema,
  lessonId: id,
  practiseIn: z.object({ format: debateFormatIdSchema, topic: z.string().max(200) }),
});
export type DailyChallenge = z.infer<typeof dailyChallengeSchema>;
