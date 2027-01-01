import { outcomeFor, type Scenario, type ScenarioRun } from '../../domain/scenario.js';
import { setReflection } from '../../services/scenarios.js';
import { Section, TextArea } from '../ui/index.js';
import { Factors } from './Factors.js';
import { Onward } from './Onward.js';
import { ReviewDecision } from './ReviewDecision.js';
import { SourcedList } from './Sourced.js';

export function Review({ scenario, run }: { scenario: Scenario; run: ScenarioRun }) {
  const outcome = outcomeFor(scenario, run);
  return (
    <>
      <section aria-labelledby="simulated" className="border-t border-beam pt-5">
        <h2 id="simulated" className="text-xl">
          In your simulation
        </h2>
        <p className="mt-1 text-sm text-mist">
          Worked out by fixed rules from your choices. This is not what happened.
        </p>
        <p className="mt-4 text-lg font-medium">{outcome.title}</p>
        <p className="measure mt-1">{outcome.text}</p>
        <div className="mt-6">
          <Factors scenario={scenario} run={run} />
        </div>
      </section>

      <section aria-labelledby="history" className="mt-14 rounded-lg border border-gilt p-5 sm:p-7">
        <h2 id="history" className="text-xl text-gilt">
          What really happened
        </h2>
        <p className="mt-1 mb-5 text-sm text-mist">
          From the historical record, with sources. Your choices did not change it.
        </p>
        <SourcedList items={scenario.historicalOutcome} />
      </section>

      <Section title="Your decisions">
        <ol className="divide-y divide-line border-y border-line">
          {run.choices.map((c, i) => (
            <ReviewDecision key={c.pointId} point={scenario.points[i]!} choice={c} runId={run.id} />
          ))}
        </ol>
      </Section>

      {scenario.hindsight.length > 0 && (
        <Section title="What nobody knew at the time">
          <SourcedList items={scenario.hindsight} />
        </Section>
      )}

      <Section title="What this simulation simplified">
        <ul className="measure list-disc space-y-2 pl-5">
          {scenario.simplifications.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Section>

      <Section title="Your reflection">
        <div className="measure">
          <TextArea
            label="What did you prioritise, and what did you overlook?"
            value={run.reflection}
            maxLength={4000}
            onChange={(e) => setReflection(run.id, e.target.value)}
            hint="Saved in this browser as you type."
          />
        </div>
      </Section>

      <Onward scenario={scenario} />
    </>
  );
}
