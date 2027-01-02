import { optionById, type Scenario, type ScenarioRun } from '../../domain/scenario.js';
import { Button, Section } from '../ui/index.js';
import { Factors } from './Factors.js';

export function Consequence({
  scenario,
  run,
  onContinue,
}: {
  scenario: Scenario;
  run: ScenarioRun;
  onContinue: () => void;
}) {
  const option = optionById(scenario, run.choices.at(-1)!.optionId)!;
  return (
    <>
      <p className="text-sm text-mist">You chose</p>
      <p className="measure font-medium">{option.text}</p>
      <p className="measure mt-6 border-l-2 border-beam pl-4 text-lg">{option.consequence}</p>
      <Button className="mt-8 w-full sm:w-auto" onClick={onContinue}>
        {run.completedAt ? 'See the review' : 'Go to the next decision'}
      </Button>
      <Section title="Where your choices lean so far">
        <Factors scenario={scenario} run={run} />
      </Section>
    </>
  );
}

/** For someone returning to a run: what they decided, without anything new. */
export function SoFar({ scenario, run }: { scenario: Scenario; run: ScenarioRun }) {
  if (run.choices.length === 0) return null;
  return (
    <details className="mt-14 border-y border-line">
      <summary className="min-h-11 py-3 text-sm font-medium">What you have decided so far</summary>
      <ol className="space-y-4 pb-4">
        {run.choices.map((c, i) => {
          const option = optionById(scenario, c.optionId)!;
          return (
            <li key={c.pointId}>
              <p className="text-sm text-mist">{scenario.points[i]!.title}</p>
              <p className="measure font-medium">{option.text}</p>
              <p className="measure text-mist">{option.consequence}</p>
            </li>
          );
        })}
      </ol>
    </details>
  );
}
