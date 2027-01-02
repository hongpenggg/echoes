import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { describe, expect, it } from 'vitest';
import {
  factorLevel,
  orderedOptions,
  playableScenario,
} from '../../components/simulation/model.js';
import { SCENARIOS } from '../../content/scenarios/index.js';
import SimulationPage from '../../pages/SimulationPage.js';
import SimulationsPage from '../../pages/SimulationsPage.js';
import { scenarioStore, startRun } from '../../services/scenarios.js';

const scenario = SCENARIOS[0]!;
const point = scenario.points[0]!;

const open = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/simulations" element={<SimulationsPage />} />
        <Route path="/simulations/:runId" element={<SimulationPage />} />
      </Routes>
    </MemoryRouter>,
  );

const stored = () => scenarioStore.get()[0]!;

async function decide() {
  await userEvent.click(screen.getAllByRole('radio')[0]!);
  await userEvent.click(screen.getByRole('button', { name: 'Confirm your decision' }));
}

describe('simulation helpers', () => {
  it('puts factor totals into five steps with words', () => {
    expect([-5, -1, 0, 2, 6].map((n) => factorLevel(n).step)).toEqual([1, 2, 3, 4, 5]);
    expect(factorLevel(0).word).toBe('Middling');
  });

  it('keeps one option order per run, with every option in it', () => {
    const ids = orderedOptions(point, 'run-a').map((o) => o.id);
    expect(orderedOptions(point, 'run-a').map((o) => o.id)).toEqual(ids);
    expect([...ids].sort()).toEqual(point.options.map((o) => o.id).sort());
  });

  it('refuses a run from another version or with unknown choices', () => {
    const run = { scenarioVersion: scenario.version, choices: [] };
    expect(playableScenario(run, scenario)).toBe(scenario);
    expect(playableScenario({ ...run, scenarioVersion: 99 }, scenario)).toBeUndefined();
    expect(
      playableScenario(
        { ...run, choices: [{ pointId: point.id, optionId: 'gone', consulted: [] }] },
        scenario,
      ),
    ).toBeUndefined();
  });
});

describe('simulations', () => {
  it('briefs before starting, and says no AI is used', async () => {
    open(`/simulations?scenario=${scenario.id}`);
    expect(screen.getByText(/No AI is used while you play/)).toBeVisible();
    expect(screen.getByText(/You cannot change what happened/)).toBeVisible();
    expect(screen.getByText(scenario.simplifications[0]!)).toBeVisible();
    expect(scenarioStore.get()).toHaveLength(0);
    await userEvent.click(screen.getAllByRole('button', { name: 'Start the simulation' })[0]!);
    expect(screen.getByRole('heading', { level: 1, name: point.title })).toBeVisible();
    expect(scenarioStore.get()).toHaveLength(1);
  });

  it('asks for a choice, records documents and reason, and hides history until the review', async () => {
    const run = startRun(scenario);
    open(`/simulations/${run.id}`);
    await userEvent.click(screen.getByRole('button', { name: 'Confirm your decision' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Choose one of the options first.');
    await userEvent.click(screen.getByRole('button', { name: point.available[0]!.title }));
    await userEvent.type(screen.getByRole('textbox'), 'Better to know more.');
    await decide();
    expect(stored().choices[0]).toMatchObject({
      reason: 'Better to know more.',
      consulted: [point.available[0]!.id],
    });
    expect(screen.queryByText('What was really done')).not.toBeInTheDocument();
    expect(screen.queryByText('What really happened')).not.toBeInTheDocument();
  });

  it('plays through to a review that keeps simulation and history apart, and saves the reflection', async () => {
    const run = startRun(scenario);
    open(`/simulations/${run.id}`);
    for (let i = 0; i < scenario.points.length; i++) {
      await decide();
      await userEvent.click(screen.getByRole('button', { name: /next decision|See the review/ }));
    }
    const simulated = screen.getByRole('region', { name: 'In your simulation' });
    const history = screen.getByRole('region', { name: 'What really happened' });
    const fact = scenario.historicalOutcome[0]!.text;
    expect(within(history).getByText(fact)).toBeVisible();
    expect(within(simulated).queryByText(fact)).not.toBeInTheDocument();
    expect(screen.getAllByText('What was really done').length).toBeGreaterThan(0);
    await userEvent.type(
      screen.getByLabelText('What did you prioritise, and what did you overlook?'),
      'Speed.',
    );
    expect(stored().reflection).toBe('Speed.');
    expect(screen.getByRole('link', { name: 'Debate this question' })).toHaveAttribute(
      'href',
      `/arena?custom=${encodeURIComponent(scenario.debateTopic)}`,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Play it again' }));
    expect(scenarioStore.get()).toHaveLength(2);
    expect(screen.getByRole('heading', { level: 1, name: point.title })).toBeVisible();
  });

  it('offers to continue an unfinished run and deletes only after confirmation', async () => {
    startRun(scenario);
    open('/simulations');
    expect(screen.getByRole('link', { name: 'Continue your run' })).toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: /^Delete run/ }));
    expect(scenarioStore.get()).toHaveLength(1);
    await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(scenarioStore.get()).toHaveLength(0);
    expect(screen.getByText(/Nothing here yet/)).toBeVisible();
  });

  it('explains a run it cannot read, and keeps what was written', () => {
    const run = startRun({ id: scenario.id, version: scenario.version + 1 });
    scenarioStore.update((all) => all.map((r) => ({ ...r, reflection: 'My old thought.' })));
    open(`/simulations/${run.id}`);
    expect(screen.getByText('This run cannot be opened')).toBeVisible();
    expect(screen.getByText('My old thought.')).toBeVisible();
  });

  it('handles a run from a removed scenario and a missing run', () => {
    const run = startRun({ id: 'removed-scenario', version: 1 });
    const { unmount } = open(`/simulations/${run.id}`);
    expect(screen.getByText(/no longer part of Echoes/)).toBeVisible();
    unmount();
    open('/simulations/nope');
    expect(screen.getByText('This run is not saved in this browser.')).toBeVisible();
  });
});
