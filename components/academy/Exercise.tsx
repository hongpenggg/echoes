import type { Exercise as ExerciseData } from '../../domain/curriculum.js';
import { SKILLS } from '../../domain/curriculum.js';
import { Choice } from './Choice.js';
import { Match } from './Match.js';
import { Write } from './Write.js';

export interface ExerciseProps<T extends ExerciseData = ExerciseData> {
  exercise: T;
  /** An earlier answer, so a reload shows where you were. */
  previous?: string;
  /** `correct` is absent for written answers, which are not graded. */
  onAttempt: (answer: string, correct?: boolean) => void;
}

const WRITE_SKILLS = {
  rewrite: 'Rewrite an argument',
  steelman: 'Make the best case for the other side',
  rebut: 'Write a rebuttal',
  reflect: 'Think it through',
} as const;

export const skillName = (e: ExerciseData): string =>
  e.type === 'choice'
    ? SKILLS[e.skill]
    : e.type === 'write'
      ? WRITE_SKILLS[e.skill]
      : 'Match claims to evidence';

export function Exercise({ exercise, previous, onAttempt }: ExerciseProps) {
  const shared = { previous, onAttempt };
  return (
    <div className="measure">
      <p className="text-lg">{exercise.prompt}</p>
      {exercise.stimulus && (
        <p className="mt-3 border-l-2 border-edge pl-4 whitespace-pre-line">{exercise.stimulus}</p>
      )}
      <div className="mt-5">
        {exercise.type === 'choice' && <Choice exercise={exercise} {...shared} />}
        {exercise.type === 'match' && <Match exercise={exercise} {...shared} />}
        {exercise.type === 'write' && <Write exercise={exercise} {...shared} />}
      </div>
    </div>
  );
}
