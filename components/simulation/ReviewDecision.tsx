import { History } from 'lucide-react';
import type { DecisionPoint, ScenarioOption, ScenarioRun } from '../../domain/scenario.js';
import { Documents } from './Documents.js';
import { orderedOptions } from './model.js';

function Done() {
  return (
    <p className="flex items-center gap-2 text-sm font-medium text-gilt">
      <History size={16} aria-hidden="true" />
      What was really done
    </p>
  );
}

function Alternative({ option }: { option: ScenarioOption }) {
  return (
    <li className="py-3">
      {option.historical && <Done />}
      <p className="measure font-medium">{option.text}</p>
      <p className="measure text-sm text-mist">The case for it: {option.caseFor}</p>
      <p className="measure text-sm text-mist">What it gives up: {option.tradeOff}</p>
    </li>
  );
}

export function ReviewDecision({
  point,
  choice,
  runId,
}: {
  point: DecisionPoint;
  choice: ScenarioRun['choices'][number];
  runId: string;
}) {
  const options = orderedOptions(point, runId);
  const chosen = options.find((o) => o.id === choice.optionId)!;
  const unopened = point.available.filter((d) => !choice.consulted.includes(d.id));
  return (
    <li className="py-8 first:pt-2">
      <h3 className="text-lg font-medium">{point.title}</h3>
      <div className="mt-3 border-l-2 border-beam pl-4">
        <p className="text-sm text-mist">You chose</p>
        <p className="measure font-medium">{chosen.text}</p>
        {chosen.historical && <Done />}
        {choice.reason && (
          <p className="measure mt-2 whitespace-pre-line">
            <span className="text-mist">Your reason: </span>
            {choice.reason}
          </p>
        )}
        <p className="measure mt-2">
          <span className="text-mist">In the simulation: </span>
          {chosen.consequence}
        </p>
        <p className="measure mt-2">
          <span className="text-mist">What it gives up: </span>
          {chosen.tradeOff}
        </p>
      </div>
      {!options.some((o) => o.historical) && (
        <p className="measure mt-3 text-sm text-mist">
          None of these options is marked as what was done at the time.
        </p>
      )}
      <details className="mt-3">
        <summary className="min-h-11 py-3 text-sm font-medium text-beam">
          The other options{options.some((o) => o.historical && o !== chosen) && ', and history'}
        </summary>
        <ul className="divide-y divide-line">
          {options
            .filter((o) => o !== chosen)
            .map((o) => (
              <Alternative key={o.id} option={o} />
            ))}
        </ul>
      </details>
      {unopened.length > 0 && (
        <div className="mt-3">
          <p className="mb-2 text-sm text-mist">Documents you did not open before deciding</p>
          <Documents documents={unopened} />
        </div>
      )}
    </li>
  );
}
