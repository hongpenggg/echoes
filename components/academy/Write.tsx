import { useState, type FormEvent } from 'react';
import type { WriteExercise } from '../../domain/curriculum.js';
import { Button, TextArea } from '../ui/index.js';
import type { ExerciseProps } from './Exercise.js';
import { useReveal } from './useReveal.js';

/** Nothing here is graded: a checklist to hold your answer against, then one example answer. */
export function Write({ exercise, previous, onAttempt }: ExerciseProps<WriteExercise>) {
  const [text, setText] = useState(previous ?? '');
  const [error, setError] = useState<string>();
  const {
    revealed: saved,
    reveal: save,
    hide: edit,
    result: savedRef,
  } = useReveal(previous !== undefined);
  const { revealed: shown, reveal: show, hide: unshow, result: modelRef } = useReveal(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return setError('Write something first. A rough attempt is fine.');
    onAttempt(text.trim());
    save();
  };

  return (
    <div>
      <form onSubmit={submit}>
        <TextArea
          label="Your answer"
          value={text}
          maxLength={4000}
          error={error}
          readOnly={saved}
          hint="Nothing here is graded. Your words are saved in this browser only and are not sent anywhere."
          onChange={(e) => {
            setText(e.target.value);
            setError(undefined);
          }}
        />
        {!saved && (
          <Button type="submit" className="mt-4">
            Check it yourself
          </Button>
        )}
      </form>

      {saved && (
        <div ref={savedRef} tabIndex={-1} className="mt-6">
          <fieldset>
            <legend className="font-medium">Does your answer do these?</legend>
            {exercise.checklist.map((item) => (
              <label key={item} className="flex min-h-11 items-start gap-3 py-2">
                <input type="checkbox" className="mt-1.5 size-4 shrink-0 accent-beam" />
                <span>{item}</span>
              </label>
            ))}
          </fieldset>
          {shown ? (
            <div ref={modelRef} tabIndex={-1} className="mt-4">
              <h4 className="font-medium">One way to answer</h4>
              <p className="mt-2 border-l-2 border-edge pl-4">{exercise.modelAnswer}</p>
              <p className="mt-3 text-sm text-mist">{exercise.modelNote}</p>
              <p className="mt-4">{exercise.takeaway}</p>
            </div>
          ) : (
            <Button className="mt-4" onClick={show}>
              Show a model answer
            </Button>
          )}
          <div className="mt-3">
            <Button
              variant="quiet"
              onClick={() => {
                edit();
                unshow();
              }}
            >
              Edit your answer
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
