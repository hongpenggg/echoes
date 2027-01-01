import type { ReactNode } from 'react';
import { getScenario } from '../../content/scenarios/index.js';
import type { ScenarioRun } from '../../domain/scenario.js';
import { ButtonLink, Notice, Page, Section } from '../ui/index.js';

/** A run we can no longer read. What the person wrote is still theirs to see. */
export function Unavailable({ run, onDelete }: { run: ScenarioRun; onDelete: ReactNode }) {
  const scenario = getScenario(run.scenarioId);
  const written = [...run.choices.flatMap((c) => c.reason ?? []), run.reflection].filter(Boolean);
  return (
    <Page title={scenario?.title ?? 'Simulation not available'} width="reading">
      <Notice title="This run cannot be opened">
        {scenario
          ? 'The simulation has been revised since you played it, so your old choices no longer match it. You can start again with the new version.'
          : 'The simulation it belongs to is no longer part of Echoes.'}
      </Notice>
      {written.length > 0 && (
        <Section title="What you wrote">
          <ul className="space-y-3">
            {written.map((text, i) => (
              <li key={i} className="measure whitespace-pre-line">
                {text}
              </li>
            ))}
          </ul>
        </Section>
      )}
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink to={scenario ? `/simulations?scenario=${scenario.id}` : '/simulations'}>
          {scenario ? 'Read the new briefing' : 'See the simulations'}
        </ButtonLink>
        {onDelete}
      </div>
    </Page>
  );
}
