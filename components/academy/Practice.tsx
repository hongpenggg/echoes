import { useId, useRef, useState, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import type { FallacyEntry } from '../../domain/curriculum.js';
import { useStore } from '../../services/persistence/store.js';
import { learningStore, newAttempt, recordAttempt } from '../../services/learning.js';
import { Button, ChoiceList } from '../ui/index.js';
import { latestAnswers } from './progress.js';
import { useReveal } from './useReveal.js';
import { Verdict } from './Verdict.js';

type Judgement = FallacyEntry['practice'][number]['verdict'];
const WORDS: Record<Judgement, string> = {
  applies: 'Applies',
  not_applicable: 'Does not apply',
  uncertain: 'Uncertain',
};
const OPTIONS = (Object.keys(WORDS) as Judgement[]).map((value) => ({
  value,
  label: WORDS[value],
}));

function Marked({ text, span }: { text: string; span: string }) {
  const at = text.indexOf(span);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-sm bg-rise px-0.5 text-chalk underline decoration-beam decoration-2 underline-offset-4">
        {span}
      </mark>
      {text.slice(at + span.length)}
    </>
  );
}

function Case({ name, item }: { name: string; item: FallacyEntry['practice'][number] }) {
  const id = useId();
  const { attempts } = useStore(learningStore);
  const previous = OPTIONS.find((o) => o.value === latestAnswers(attempts).get(item.id))?.value;
  const [picked, setPicked] = useState<Judgement | undefined>(previous);
  const [error, setError] = useState(false);
  const { revealed, reveal, hide, result } = useReveal(previous !== undefined);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!picked) return setError(true);
    recordAttempt(
      newAttempt({ exerciseId: item.id, answer: picked, correct: picked === item.verdict }),
    );
    reveal();
  };

  return (
    <>
      <p className="border-l-2 border-edge pl-4 text-lg">
        <Marked text={item.text} span={item.span} />
      </p>
      {revealed ? (
        <div ref={result} tabIndex={-1} className="mt-5">
          <p>
            <Verdict good={picked === item.verdict}>
              {picked === item.verdict ? 'We judged it the same way' : 'We judged it differently'}
            </Verdict>
          </p>
          <p className="mt-2 text-sm text-mist">
            You said: {WORDS[picked!]}. Our reading: {WORDS[item.verdict]}.
          </p>
          <p className="mt-3">{item.explanation}</p>
          <Button
            variant="secondary"
            className="mt-4"
            onClick={() => {
              setPicked(undefined);
              hide();
            }}
          >
            Judge it again
          </Button>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-5">
          <ChoiceList<Judgement>
            legend={`Does "${name}" fit the marked words?`}
            name={id}
            value={picked}
            columns={3}
            onChange={(v) => {
              setPicked(v);
              setError(false);
            }}
            options={OPTIONS}
          />
          {error && (
            <p role="alert" className="mt-2 text-sm text-ember">
              Choose one of the three first.
            </p>
          )}
          <Button type="submit" className="mt-4">
            Check judgement
          </Button>
        </form>
      )}
    </>
  );
}

export function Practice({ fallacy }: { fallacy: FallacyEntry }) {
  const [index, setIndex] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const total = fallacy.practice.length;
  const item = fallacy.practice[index]!;
  const go = (to: number) => {
    flushSync(() => setIndex(to));
    heading.current?.focus();
  };

  return (
    <div className="measure">
      <h3 ref={heading} tabIndex={-1} className="mb-3 text-sm text-mist">
        Case {index + 1} of {total}
      </h3>
      <Case key={item.id} name={fallacy.name} item={item} />
      <div className="mt-6 flex flex-wrap gap-3">
        {index > 0 && (
          <Button variant="secondary" onClick={() => go(index - 1)}>
            Previous case
          </Button>
        )}
        {index < total - 1 && (
          <Button variant="secondary" onClick={() => go(index + 1)}>
            Next case
          </Button>
        )}
      </div>
    </div>
  );
}
