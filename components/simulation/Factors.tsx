import type { Scenario, ScenarioRun } from '../../domain/scenario.js';
import { factorTotals } from '../../domain/scenario.js';
import { factorLevel } from './model.js';

export function Factors({
  scenario,
  run,
}: {
  scenario: Scenario;
  run: Pick<ScenarioRun, 'choices'>;
}) {
  const totals = factorTotals(scenario, run);
  return (
    <div>
      <ul className="divide-y divide-line border-y border-line">
        {scenario.factors.map((f) => {
          const { step, word } = factorLevel(totals[f.id] ?? f.start);
          return (
            <li key={f.id} className="py-3">
              <p className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium">{f.label}</span>
                <span className="flex shrink-0 items-center gap-3 text-sm">
                  {word}
                  <span className="flex gap-1" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`h-3 w-1.5 rounded-sm ${n <= step ? 'bg-beam' : 'bg-line'}`}
                      />
                    ))}
                  </span>
                </span>
              </p>
              <p className="measure text-sm text-mist">{f.description}</p>
            </li>
          );
        })}
      </ul>
      <p className="measure mt-2 text-sm text-mist">
        These are teaching devices that show which way your choices lean. They are not measurements,
        and neither end is the better one.
      </p>
    </div>
  );
}
