import { useId, useState, type FormEvent } from 'react';
import type { ChoiceExercise } from '../../domain/curriculum.js';
import { Button } from '../ui/index.js';
import type { ExerciseProps } from './Exercise.js';
import { useReveal } from './useReveal.js';
import { Verdict } from './Verdict.js';

export function Choice({ exercise, previous, onAttempt }: ExerciseProps<ChoiceExercise>) {
  const name = useId();
  const known = exercise.options.some((o) => o.id === previous);
  const [picked, setPicked] = useState(known ? previous : undefined);
  const [error, setError] = useState(false);
  const { revealed, reveal, hide, result } = useReveal(known);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const option = exercise.options.find((o) => o.id === picked);
    if (!option) return setError(true);
    onAttempt(option.id, option.correct);
    reveal();
  };

  if (revealed) {
    const right = exercise.options.find((o) => o.id === picked)?.correct ?? false;
    return (
      <div ref={result} tabIndex={-1}>
        <p className="mb-3 text-lg">
          {right ? 'That is the stronger answer.' : 'Not the strongest answer.'}
        </p>
        <ul className="border-b border-line">
          {exercise.options.map((o) => (
            <li key={o.id} className="border-t border-line py-4">
              <p>{o.text}</p>
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                <Verdict good={o.correct}>
                  {o.correct ? 'Stronger answer' : 'Weaker answer'}
                </Verdict>
                {o.id === picked && <span className="text-sm font-medium">Your choice</span>}
              </p>
              <p className="mt-1 text-sm text-mist">{o.why}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4">{exercise.takeaway}</p>
        <Button
          variant="secondary"
          className="mt-4"
          onClick={() => {
            setPicked(undefined);
            hide();
          }}
        >
          Try again
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <fieldset aria-describedby={error ? `${name}-error` : undefined}>
        <legend className="sr-only">Your answer</legend>
        <div className="grid gap-2">
          {exercise.options.map((o) => (
            <label
              key={o.id}
              className="flex min-h-11 items-start gap-3 rounded-md border border-line px-4 py-3 transition-colors hover:border-edge has-checked:border-beam has-checked:bg-rise"
            >
              <input
                type="radio"
                name={name}
                checked={picked === o.id}
                onChange={() => {
                  setPicked(o.id);
                  setError(false);
                }}
                className="mt-1.5 size-4 shrink-0 accent-beam"
              />
              <span className="min-w-0">{o.text}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {error && (
        <p id={`${name}-error`} role="alert" className="mt-2 text-sm text-ember">
          Choose an answer first.
        </p>
      )}
      <Button type="submit" className="mt-4">
        Check answer
      </Button>
    </form>
  );
}
