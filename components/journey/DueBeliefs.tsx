import { Link } from 'react-router';
import { beliefStore, dueBeliefs } from '../../services/journal.js';
import { useStore } from '../../services/persistence/store.js';

/** A quiet reminder, shown only when a date you chose has arrived. */
export function DueBeliefs() {
  const due = dueBeliefs(useStore(beliefStore));
  if (due.length === 0) return null;
  return (
    <section aria-labelledby="due" className="mb-10">
      <h2 id="due" className="mb-1 text-xl">
        Due to look at again
      </h2>
      <p className="mb-3 text-sm text-mist">You asked to come back to these.</p>
      <ul className="divide-y divide-line border-y border-line">
        {due.map((b) => (
          <li key={b.id}>
            <Link
              to={`/journey/beliefs/${b.id}`}
              className="flex min-h-11 items-center py-3 hover:text-beam"
            >
              {b.question}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
