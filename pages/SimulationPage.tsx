import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';
import { Consequence, SoFar } from '../components/simulation/Consequence.js';
import { Decision } from '../components/simulation/Decision.js';
import { DeleteRun } from '../components/simulation/DeleteRun.js';
import { playableScenario } from '../components/simulation/model.js';
import { Review } from '../components/simulation/Review.js';
import { Hindsight } from '../components/simulation/Sourced.js';
import { Unavailable } from '../components/simulation/Unavailable.js';
import { Button, ButtonLink, EmptyState, Page, useDocumentTitle } from '../components/ui/index.js';
import { getScenario } from '../content/scenarios/index.js';
import { currentPoint, type Scenario, type ScenarioRun } from '../domain/scenario.js';
import { useStore } from '../services/persistence/store.js';
import { scenarioStore, startRun } from '../services/scenarios.js';

/** The full-screen view of one run: a decision, what followed, or the review. */
function Play({
  scenario,
  run,
  onDelete,
}: {
  scenario: Scenario;
  run: ScenarioRun;
  onDelete: () => void;
}) {
  const navigate = useNavigate();
  const [showingResult, setShowingResult] = useState(false);
  const point = currentPoint(scenario, run);
  const reviewing = !showingResult && !point;
  const heading = reviewing
    ? `Review: ${scenario.title}`
    : showingResult
      ? 'What followed'
      : point!.title;
  const step = showingResult ? run.choices.length : run.choices.length + 1;
  useDocumentTitle(reviewing ? heading : scenario.title);

  // Each step replaces the page, so focus and scroll move to its heading.
  const title = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
  }, [heading, step]);

  return (
    <>
      <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-2 sm:px-10">
        <p className="min-w-0 text-sm text-mist">{scenario.title}</p>
        <ButtonLink to="/simulations" variant="quiet" size="sm" icon={<X size={18} />}>
          Leave
        </ButtonLink>
      </header>
      <div className="mx-auto max-w-3xl px-5 pt-8 pb-20 sm:px-10 sm:pt-12">
        {!reviewing && (
          <p className="mb-2 text-sm text-mist">
            Decision {step} of {scenario.points.length}. Your place is saved.
          </p>
        )}
        <h1 ref={title} tabIndex={-1} className="mb-6 text-2xl font-light outline-none sm:text-3xl">
          {heading}
        </h1>
        {showingResult ? (
          <Consequence scenario={scenario} run={run} onContinue={() => setShowingResult(false)} />
        ) : point ? (
          <>
            <Decision
              key={point.id}
              scenario={scenario}
              run={run}
              point={point}
              onDecided={() => setShowingResult(true)}
            />
            <SoFar scenario={scenario} run={run} />
            <Hindsight items={scenario.hindsight} />
          </>
        ) : (
          <>
            <Review scenario={scenario} run={run} />
            <div className="mt-14 flex flex-wrap gap-3 border-t border-line pt-6">
              <Button onClick={() => void navigate(`/simulations/${startRun(scenario).id}`)}>
                Play it again
              </Button>
              <ButtonLink to="/simulations" variant="secondary">
                All simulations
              </ButtonLink>
              <Button variant="danger" onClick={onDelete}>
                Delete this run
              </Button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default function SimulationPage() {
  const { runId } = useParams();
  const navigate = useNavigate();
  const run = useStore(scenarioStore).find((r) => r.id === runId);
  const [deleting, setDeleting] = useState<string>();

  if (!run) {
    return (
      <Page title="Run not found">
        <EmptyState
          title="This run is not saved in this browser."
          action={<ButtonLink to="/simulations">See the simulations</ButtonLink>}
        >
          It may have been deleted, or started on another device.
        </EmptyState>
      </Page>
    );
  }
  const scenario = playableScenario(run, getScenario(run.scenarioId));
  return (
    <>
      {scenario ? (
        <Play key={run.id} scenario={scenario} run={run} onDelete={() => setDeleting(run.id)} />
      ) : (
        <Unavailable
          run={run}
          onDelete={
            <Button variant="danger" onClick={() => setDeleting(run.id)}>
              Delete this run
            </Button>
          }
        />
      )}
      <DeleteRun
        runId={deleting}
        onClose={() => setDeleting(undefined)}
        onDeleted={() => void navigate('/simulations')}
      />
    </>
  );
}
