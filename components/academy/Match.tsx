import { useState, type FormEvent } from 'react';
import type { MatchExercise } from '../../domain/curriculum.js';
import { Button, SelectField } from '../ui/index.js';
import type { ExerciseProps } from './Exercise.js';
import { decodeMatch, encodeMatch, matchOrder } from './progress.js';
import { useReveal } from './useReveal.js';
import { Verdict } from './Verdict.js';

const letter = (i: number) => String.fromCharCode(65 + i);

/** Pairing with selects, so it works the same by keyboard, touch and screen reader. */
export function Match({ exercise, previous, onAttempt }: ExerciseProps<MatchExercise>) {
  const evidence = matchOrder(exercise.pairs);
  const textOf = (id: string) => exercise.pairs.find((p) => p.id === id)!.right;
  const saved = decodeMatch(previous ?? '');
  const complete = (c: Record<string, string>) => exercise.pairs.every((p) => c[p.id]);
  const [chosen, setChosen] = useState(complete(saved) ? saved : {});
  const [error, setError] = useState(false);
  const { revealed, reveal, hide, result } = useReveal(complete(saved));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!complete(chosen)) return setError(true);
    onAttempt(
      encodeMatch(chosen),
      exercise.pairs.every((p) => chosen[p.id] === p.id),
    );
    reveal();
  };

  if (revealed) {
    const right = exercise.pairs.filter((p) => chosen[p.id] === p.id).length;
    return (
      <div ref={result} tabIndex={-1}>
        <p className="mb-3 text-lg">
          You matched {right} of {exercise.pairs.length}.
        </p>
        <ul className="border-b border-line">
          {exercise.pairs.map((p) => (
            <li key={p.id} className="border-t border-line py-4">
              <p className="font-medium">{p.left}</p>
              <p className="mt-1">Best evidence: {p.right}</p>
              <p className="mt-2">
                <Verdict good={chosen[p.id] === p.id}>
                  {chosen[p.id] === p.id
                    ? 'You matched these'
                    : `You chose: ${textOf(chosen[p.id]!)}`}
                </Verdict>
              </p>
              <p className="mt-1 text-sm text-mist">{p.why}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4">{exercise.takeaway}</p>
        <Button
          variant="secondary"
          className="mt-4"
          onClick={() => {
            setChosen({});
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
      <h4 className="text-sm font-medium">Evidence</h4>
      <ol className="mt-2 mb-6 border-l-2 border-edge pl-4">
        {evidence.map((p, i) => (
          <li key={p.id} className="flex gap-3 py-1">
            <span className="w-4 shrink-0 font-medium">{letter(i)}</span>
            <span>{p.right}</span>
          </li>
        ))}
      </ol>
      <ul className="border-b border-line">
        {exercise.pairs.map((p) => (
          <li
            key={p.id}
            className="grid gap-x-6 gap-y-2 border-t border-line py-4 sm:grid-cols-[1fr_11rem] sm:items-center"
          >
            <p>{p.left}</p>
            <SelectField
              label={`Evidence for: ${p.left}`}
              hideLabel
              value={chosen[p.id] ?? ''}
              onChange={(value) => {
                setChosen((c) => ({ ...c, [p.id]: value }));
                setError(false);
              }}
              options={[
                { value: '', label: 'Choose' },
                ...evidence.map((e, i) => ({ value: e.id, label: `Evidence ${letter(i)}` })),
              ]}
            />
          </li>
        ))}
      </ul>
      {error && (
        <p role="alert" className="mt-2 text-sm text-ember">
          Choose evidence for every claim first.
        </p>
      )}
      <Button type="submit" className="mt-4">
        Check matches
      </Button>
    </form>
  );
}
