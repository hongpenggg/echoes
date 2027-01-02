import { useSearchParams } from 'react-router';
import { Briefing } from '../components/simulation/Briefing.js';
import { RunList } from '../components/simulation/RunList.js';
import { playableScenario } from '../components/simulation/model.js';
import { ButtonLink, EmptyState, Page, Section } from '../components/ui/index.js';
import { getScenario, SCENARIOS } from '../content/scenarios/index.js';
import type { ScenarioRun } from '../domain/scenario.js';
import { useStore } from '../services/persistence/store.js';
import { MAX_RUNS, scenarioStore } from '../services/scenarios.js';

function Catalogue() {
  const runs = [...useStore(scenarioStore)].sort((a, b) => b.updatedAt - a.updatedAt);
  const unfinished = (id: string): ScenarioRun | undefined =>
    runs.find((r) => r.scenarioId === id && !r.completedAt && playableScenario(r, getScenario(id)));

  return (
    <Page
      title="Historical simulations"
      lead="Take a place inside a real decision, with only what could be known then. No AI is used while you play: every word was written in advance."
    >
      <ul className="divide-y divide-line border-y border-line">
        {SCENARIOS.map((s) => {
          const open = unfinished(s.id);
          return (
            <li
              key={s.id}
              className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-6"
            >
              <div className="measure">
                <h2 className="text-xl">{s.title}</h2>
                <p className="text-sm text-mist">
                  {s.place}, {s.period}. About {s.minutes} minutes.
                </p>
                <p className="mt-2">{s.summary}</p>
              </div>
              <div className="flex w-full flex-col gap-2 sm:w-52">
                {open && <ButtonLink to={`/simulations/${open.id}`}>Continue your run</ButtonLink>}
                <ButtonLink
                  to={`/simulations?scenario=${s.id}`}
                  variant={open ? 'secondary' : 'primary'}
                >
                  Read the briefing
                </ButtonLink>
              </div>
            </li>
          );
        })}
      </ul>
      <Section title="Your runs">
        {runs.length > 0 ? (
          <>
            <RunList runs={runs} />
            <p className="measure mt-4 text-sm text-mist">
              Echoes keeps up to {MAX_RUNS} runs. Beyond that the oldest finished ones are removed,
              never unfinished ones.
            </p>
          </>
        ) : (
          <p className="measure text-mist">
            Nothing here yet. Runs you start are saved in this browser, so you can leave and come
            back.
          </p>
        )}
      </Section>
    </Page>
  );
}

export default function SimulationsPage() {
  const id = useSearchParams()[0].get('scenario');
  if (id === null) return <Catalogue />;
  const scenario = getScenario(id);
  if (scenario) return <Briefing key={id} scenario={scenario} />;
  return (
    <Page title="Simulation not found">
      <EmptyState
        title="There is no simulation with that name."
        action={<ButtonLink to="/simulations">See the simulations</ButtonLink>}
      />
    </Page>
  );
}
