import { useNavigate } from 'react-router';
import type { Scenario } from '../../domain/scenario.js';
import { startRun } from '../../services/scenarios.js';
import { Cite } from '../sources/Cite.js';
import { Button, ButtonLink, Notice, Page, Section } from '../ui/index.js';
import { unique } from './model.js';

const sourcesOf = (items: ReadonlyArray<{ sourceIds: string[] }>) =>
  unique(items.flatMap((i) => i.sourceIds));

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="measure list-disc space-y-2 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Briefing({ scenario }: { scenario: Scenario }) {
  const navigate = useNavigate();
  const start = () => void navigate(`/simulations/${startRun(scenario).id}`);
  return (
    <Page title={scenario.title} lead={scenario.summary} width="reading">
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-1">
        <dt className="text-mist">Period</dt>
        <dd>{scenario.period}</dd>
        <dt className="text-mist">Place</dt>
        <dd>{scenario.place}</dd>
        <dt className="text-mist">Time needed</dt>
        <dd>About {scenario.minutes} minutes. You can stop and come back.</dd>
      </dl>

      <div className="measure mt-6 space-y-3">
        <p>
          You cannot change what happened. This is a way to see how a choice looked to someone who
          had to make it.
        </p>
        <p className="text-mist">
          No AI is used while you play. Everything you read was written in advance, and fixed rules
          decide how it comes out.
        </p>
      </div>
      {scenario.contentStatus === 'draft' && (
        <div className="mt-4">
          <Notice>
            This scenario is a draft, written with AI help from the sources it lists. A historian
            has not reviewed it yet.
          </Notice>
        </div>
      )}
      <Button className="mt-6 w-full sm:w-auto" onClick={start}>
        Start the simulation
      </Button>

      <Section title="The situation">
        <div className="measure space-y-3">
          {scenario.briefing.map((b) => (
            <p key={b.text}>{b.text}</p>
          ))}
        </div>
        <Cite ids={sourcesOf(scenario.briefing)} />
      </Section>
      <Section title="Who you are">
        <p className="measure">{scenario.role}</p>
        <h3 className="mt-5 mb-1 font-medium">Your task</h3>
        <p className="measure">{scenario.objective}</p>
        <h3 className="mt-5 mb-2 font-medium">What limits you</h3>
        <Bullets items={scenario.constraints} />
      </Section>
      <Section title="Who has a stake">
        <ul className="divide-y divide-line border-y border-line">
          {scenario.stakeholders.map((s) => (
            <li key={s.name} className="py-3">
              <p className="font-medium">{s.name}</p>
              <p className="measure text-mist">{s.interest}</p>
            </li>
          ))}
        </ul>
        <Cite ids={sourcesOf(scenario.stakeholders)} />
      </Section>
      <Section title="What is simplified">
        <Bullets items={scenario.simplifications} />
      </Section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button className="w-full sm:w-auto" onClick={start}>
          Start the simulation
        </Button>
        <ButtonLink to="/simulations" variant="secondary" className="w-full sm:w-auto">
          Back to all simulations
        </ButtonLink>
      </div>
    </Page>
  );
}
