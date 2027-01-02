import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import type { BeliefRecord } from '../../domain/journal.js';
import { currentConfidence, currentPosition } from '../../services/journal.js';
import { Button, EmptyState } from '../ui/index.js';
import { BeliefForm } from './BeliefForm.js';
import { longDate } from './dates.js';

export function BeliefList({ beliefs }: { beliefs: readonly BeliefRecord[] }) {
  const [now] = useState(() => Date.now());
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);

  if (adding) {
    return (
      <BeliefForm
        onCreated={(id) => void navigate(`/journey/beliefs/${id}`)}
        onCancel={() => setAdding(false)}
      />
    );
  }
  const add = <Button onClick={() => setAdding(true)}>Record a position</Button>;
  if (beliefs.length === 0) {
    return (
      <EmptyState title="You have not recorded a position yet." action={add}>
        Write down where you stand on a question, and return to it later. Keeping your view,
        changing it or growing less sure are all worth recording. Only what you write here counts;
        what you argue in a debate is not taken as your belief.
      </EmptyState>
    );
  }

  return (
    <>
      {add}
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {[...beliefs]
          .sort((a, b) => b.updatedAt - a.updatedAt)
          .map((b) => (
            <li key={b.id}>
              <Link to={`/journey/beliefs/${b.id}`} className="block py-4 hover:text-beam">
                <span className="line-clamp-2 font-medium">{b.question}</span>
                <span className="measure line-clamp-2 text-mist">{currentPosition(b)}</span>
                <span className="mt-1 block text-sm text-mist">
                  Confidence {currentConfidence(b)} out of 100, {b.revisions.length + 1}{' '}
                  {b.revisions.length ? 'entries' : 'entry'}, updated {longDate(b.updatedAt)}.
                  {b.revisitAt !== undefined &&
                    (b.revisitAt <= now
                      ? ' Due to look at again.'
                      : ` Look again on ${longDate(b.revisitAt)}.`)}
                </span>
              </Link>
            </li>
          ))}
      </ul>
    </>
  );
}
