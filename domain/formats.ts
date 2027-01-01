/**
 * Debate formats as explicit state machines.
 *
 * The client applies `advance` after a turn has been accepted; the model never
 * moves a debate between stages. The server uses the same registry to reject
 * stage/intent combinations that do not exist.
 */
import { z } from 'zod';

export const DEBATE_FORMAT_IDS = [
  'free',
  'socratic',
  'oxford',
  'devils_advocate',
  'steelman',
] as const;
export const debateFormatIdSchema = z.enum(DEBATE_FORMAT_IDS);
export type DebateFormatId = z.infer<typeof debateFormatIdSchema>;

export const DIFFICULTIES = ['guided', 'standard', 'advanced'] as const;
export const debateDifficultySchema = z.enum(DIFFICULTIES);
export type DebateDifficulty = z.infer<typeof debateDifficultySchema>;

export const DIFFICULTY_META: Record<DebateDifficulty, { label: string; description: string }> = {
  guided: {
    label: 'Guided',
    description: 'One point at a time, plain language, and a nudge when you are stuck.',
  },
  standard: {
    label: 'Standard',
    description: 'A fair but firm opponent who tests your main claims.',
  },
  advanced: {
    label: 'Advanced',
    description: 'Dense, demanding replies that go after your assumptions.',
  },
};

/**
 * What a user turn is for. Only `argue` and `restate` are argument; the others
 * are requests, and are left out of evaluation.
 */
export const TURN_INTENTS = ['argue', 'open', 'hint', 'clarify', 'synthesis', 'restate'] as const;
export const turnIntentSchema = z.enum(TURN_INTENTS);
export type TurnIntent = z.infer<typeof turnIntentSchema>;
export const ARGUMENT_INTENTS: readonly TurnIntent[] = ['argue', 'restate'];

/** Default message text for intents triggered by a button rather than typing. */
export const INTENT_MESSAGES: Partial<Record<TurnIntent, string>> = {
  open: 'Present your argument.',
  hint: 'Can I have a hint?',
  synthesis: 'Please step out of the debate and summarise both sides neutrally.',
};

export interface StageDefinition {
  id: string;
  label: string;
  /** What the user is asked to do here. */
  userTask: string;
  /** Intents the user may send in this stage. Empty means the stage takes no input. */
  intents: readonly TurnIntent[];
  /** True when the format is finished and only review remains. */
  terminal?: boolean;
}

export interface FormatDefinition {
  id: DebateFormatId;
  name: string;
  summary: string;
  structure: string;
  stages: readonly StageDefinition[];
  /** Stages happen once each, in order, so progress through them is meaningful. */
  linear: boolean;
  requiresProposition: boolean;
  position: 'none' | 'optional' | 'required';
}

export const SOCRATIC_CHECKPOINT_EVERY = 4;

export const FORMATS: Record<DebateFormatId, FormatDefinition> = {
  free: {
    id: 'free',
    name: 'Free debate',
    summary: 'An open conversation. Claim, question, concede or change direction.',
    structure: 'No fixed rounds. You decide when it ends.',
    linear: false,
    requiresProposition: false,
    position: 'optional',
    stages: [
      {
        id: 'open',
        label: 'Open debate',
        userTask: 'Make a claim, ask a question, or challenge the last reply.',
        intents: ['argue', 'synthesis'],
      },
    ],
  },
  socratic: {
    id: 'socratic',
    name: 'Socratic interrogation',
    summary: 'You answer one focused question at a time, and see what your answers commit you to.',
    structure: `A summary of what is settled and what is still open after every ${SOCRATIC_CHECKPOINT_EVERY} answers.`,
    linear: false,
    requiresProposition: false,
    position: 'none',
    stages: [
      {
        id: 'inquiry',
        label: 'Inquiry',
        userTask: 'Answer the question, ask what it means, or ask for a hint.',
        intents: ['argue', 'clarify', 'hint'],
      },
      {
        id: 'checkpoint',
        label: 'Checkpoint',
        userTask: 'Give one more answer. The reply will sum up what is settled and what is not.',
        intents: ['argue', 'clarify', 'hint'],
      },
    ],
  },
  oxford: {
    id: 'oxford',
    name: 'Oxford-style debate',
    summary: 'A formal proposition, a side each, and fixed rounds.',
    structure: 'Opening, rebuttal, cross-examination, closing. You speak first in every round.',
    linear: true,
    requiresProposition: true,
    position: 'required',
    stages: [
      {
        id: 'opening',
        label: 'Opening',
        userTask: 'State your case for your side of the proposition.',
        intents: ['argue'],
      },
      {
        id: 'rebuttal',
        label: 'Rebuttal',
        userTask: "Answer your opponent's strongest opening point.",
        intents: ['argue'],
      },
      {
        id: 'cross',
        label: 'Cross-examination',
        userTask: 'Press the weakest step in their case and defend your own.',
        intents: ['argue'],
      },
      {
        id: 'closing',
        label: 'Closing',
        userTask: 'Sum up. What does the debate come down to, and why does your side hold?',
        intents: ['argue'],
      },
      {
        id: 'review',
        label: 'Review',
        userTask: 'All rounds are complete. Get your report when you are ready.',
        intents: [],
        terminal: true,
      },
    ],
  },
  devils_advocate: {
    id: 'devils_advocate',
    name: "Devil's advocate",
    summary: 'Declare a position. Your opponent makes the best case against it, for practice.',
    structure: 'No fixed rounds. You can swap sides or ask for a neutral summary at any time.',
    linear: false,
    requiresProposition: false,
    position: 'required',
    stages: [
      {
        id: 'contest',
        label: 'Contest',
        userTask: 'Defend your position against the strongest case for the other side.',
        intents: ['argue', 'synthesis'],
      },
    ],
  },
  steelman: {
    id: 'steelman',
    name: 'Steelmanning challenge',
    summary: 'Restate an opposing argument at its strongest before you may rebut it.',
    structure: 'Read the argument, restate it fairly, then rebut. A coach checks the restatement.',
    linear: true,
    requiresProposition: false,
    position: 'optional',
    stages: [
      {
        id: 'presentation',
        label: 'Their argument',
        userTask: 'Ask your opponent to present the argument you will restate.',
        intents: ['open'],
      },
      {
        id: 'restatement',
        label: 'Your restatement',
        userTask:
          'Put their argument in its strongest reasonable form. You do not have to agree with it.',
        intents: ['restate', 'clarify'],
      },
      {
        id: 'rebuttal',
        label: 'Rebuttal',
        userTask: 'Now answer the argument as you restated it.',
        intents: ['argue'],
      },
    ],
  },
};

export const progressSchema = z.object({
  stageId: z.string(),
  /** Argument turns completed in the whole session. */
  argumentTurns: z.number().int().min(0),
  /** Socratic: checkpoints reached. Steelman: restatement attempts. */
  counter: z.number().int().min(0),
  /** Devil's advocate: user and opponent have traded sides. */
  sidesSwapped: z.boolean(),
});
export type DebateProgress = z.infer<typeof progressSchema>;

export type DebateEvent =
  | { type: 'turn_completed'; intent: TurnIntent }
  | { type: 'restatement_judged'; fair: boolean }
  | { type: 'swap_sides' };

export function initialProgress(format: DebateFormatId): DebateProgress {
  return {
    stageId: FORMATS[format].stages[0]!.id,
    argumentTurns: 0,
    counter: 0,
    sidesSwapped: false,
  };
}

export function getStage(format: DebateFormatId, stageId: string): StageDefinition | undefined {
  return FORMATS[format].stages.find((s) => s.id === stageId);
}

export function canSend(format: DebateFormatId, stageId: string, intent: TurnIntent): boolean {
  return getStage(format, stageId)?.intents.includes(intent) ?? false;
}

/** Pure transition function. Events that do not apply leave progress unchanged. */
export function advance(
  format: DebateFormatId,
  progress: DebateProgress,
  event: DebateEvent,
): DebateProgress {
  if (event.type === 'swap_sides') {
    return format === 'devils_advocate'
      ? { ...progress, sidesSwapped: !progress.sidesSwapped }
      : progress;
  }

  if (event.type === 'restatement_judged') {
    if (format !== 'steelman' || progress.stageId !== 'restatement') return progress;
    return {
      ...progress,
      argumentTurns: progress.argumentTurns + 1,
      counter: progress.counter + 1,
      stageId: event.fair ? 'rebuttal' : 'restatement',
    };
  }

  if (!canSend(format, progress.stageId, event.intent)) return progress;
  // A restatement only counts once it has been judged.
  if (event.intent === 'restate') return progress;

  const isArgument = ARGUMENT_INTENTS.includes(event.intent);
  const next: DebateProgress = {
    ...progress,
    argumentTurns: progress.argumentTurns + (isArgument ? 1 : 0),
  };

  switch (format) {
    case 'free':
    case 'devils_advocate':
      return next;
    case 'steelman':
      return event.intent === 'open' ? { ...next, stageId: 'restatement' } : next;
    case 'oxford': {
      const stages = FORMATS.oxford.stages;
      const index = stages.findIndex((s) => s.id === progress.stageId);
      return { ...next, stageId: stages[Math.min(index + 1, stages.length - 1)]!.id };
    }
    case 'socratic': {
      if (!isArgument) return next;
      if (progress.stageId === 'checkpoint') {
        return { ...next, stageId: 'inquiry', counter: progress.counter + 1 };
      }
      // The answer after this one is the one that gets summed up.
      const upcoming = next.argumentTurns + 1;
      return upcoming % SOCRATIC_CHECKPOINT_EVERY === 0 ? { ...next, stageId: 'checkpoint' } : next;
    }
  }
}

export function isComplete(format: DebateFormatId, progress: DebateProgress): boolean {
  return getStage(format, progress.stageId)?.terminal ?? false;
}
