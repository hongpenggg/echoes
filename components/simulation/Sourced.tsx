import type { Scenario } from '../../domain/scenario.js';
import { Cite } from '../sources/Cite.js';

/** Statements from the record, each with what supports it. */
export function SourcedList({ items }: { items: Scenario['historicalOutcome'] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.text}>
          <p className="measure">{item.text}</p>
          <Cite ids={item.sourceIds} />
        </li>
      ))}
    </ul>
  );
}

/** Later knowledge stays shut until asked for, apart from what was known at the time. */
export function Hindsight({ items }: { items: Scenario['hindsight'] }) {
  if (items.length === 0) return null;
  return (
    <details className="mt-14 rounded-md border border-dashed border-edge px-4">
      <summary className="min-h-11 py-3 text-sm font-medium">
        What we know now (gives away what happened)
      </summary>
      <div className="pb-4">
        <p className="measure mb-4 text-sm text-mist">
          Nobody making this decision could have known the following. Leave it closed if you want to
          decide as they had to.
        </p>
        <SourcedList items={items} />
      </div>
    </details>
  );
}
