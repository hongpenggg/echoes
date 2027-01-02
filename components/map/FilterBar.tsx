import { NODE_KIND_LABELS } from '../../domain/analysis.js';
import { Button, Toggle } from '../ui/index.js';
import { KindMark } from './KindMark.js';
import {
  kindsIn,
  NO_FILTERS,
  speakerLabel,
  speakersIn,
  type Filters,
  type Graph,
} from './model.js';

function flip<T>(set: ReadonlySet<T>, value: T): Set<T> {
  const next = new Set(set);
  if (!next.delete(value)) next.add(value);
  return next;
}

/** A pressed filter is shown. Only what this map contains is offered. */
export function FilterBar({
  map,
  thinker,
  filters,
  onChange,
  shown,
}: {
  map: Graph;
  thinker: string;
  filters: Filters;
  onChange: (filters: Filters) => void;
  shown: number;
}) {
  const filtered = filters.hiddenKinds.size + filters.hiddenSpeakers.size > 0;
  return (
    <details className="group border-y border-line">
      <summary className="flex min-h-11 flex-wrap items-center gap-x-4 text-sm">
        <span className="font-medium text-beam">Filters</span>
        <span className="text-mist" role="status">
          Showing {shown} of {map.nodes.length} points
        </span>
      </summary>
      <div className="space-y-4 pt-2 pb-4">
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Who said it</legend>
          <div className="flex flex-wrap gap-2">
            {speakersIn(map).map((s) => (
              <Toggle
                key={s}
                pressed={!filters.hiddenSpeakers.has(s)}
                onChange={() =>
                  onChange({ ...filters, hiddenSpeakers: flip(filters.hiddenSpeakers, s) })
                }
              >
                {speakerLabel(s, thinker)}
              </Toggle>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Kind of point</legend>
          <div className="flex flex-wrap gap-2">
            {kindsIn(map).map((k) => (
              <Toggle
                key={k}
                pressed={!filters.hiddenKinds.has(k)}
                onChange={() => onChange({ ...filters, hiddenKinds: flip(filters.hiddenKinds, k) })}
              >
                <span className="flex items-center gap-2">
                  <KindMark kind={k} />
                  {NODE_KIND_LABELS[k]}
                </span>
              </Toggle>
            ))}
          </div>
        </fieldset>
        {filtered && (
          <Button variant="quiet" size="sm" className="-ml-3" onClick={() => onChange(NO_FILTERS)}>
            Show everything
          </Button>
        )}
      </div>
    </details>
  );
}
