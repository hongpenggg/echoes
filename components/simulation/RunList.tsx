import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import { getScenario } from '../../content/scenarios/index.js';
import { outcomeFor, type ScenarioRun } from '../../domain/scenario.js';
import { formatDate } from '../SessionList.js';
import { IconButton } from '../ui/index.js';
import { DeleteRun } from './DeleteRun.js';
import { playableScenario } from './model.js';

function describe(run: ScenarioRun) {
  const known = getScenario(run.scenarioId);
  const scenario = playableScenario(run, known);
  const title = known?.title ?? 'A simulation that is no longer available';
  if (!scenario) return { title, state: 'Cannot be continued' };
  return {
    title,
    state: run.completedAt
      ? `Finished: ${outcomeFor(scenario, run).title}`
      : `Unfinished, at decision ${run.choices.length + 1} of ${scenario.points.length}`,
  };
}

export function RunList({ runs }: { runs: readonly ScenarioRun[] }) {
  const [deleting, setDeleting] = useState<ScenarioRun>();
  return (
    <>
      <ul className="divide-y divide-line border-y border-line">
        {runs.map((run) => {
          const { title, state } = describe(run);
          return (
            <li key={run.id} className="flex items-center gap-2">
              <Link to={`/simulations/${run.id}`} className="min-w-0 flex-1 py-4 hover:text-beam">
                <span className="block font-medium">{title}</span>
                <span className="block text-sm text-mist">
                  {state}, {formatDate(run.updatedAt)}
                </span>
              </Link>
              <IconButton
                label={`Delete run: ${title}, ${formatDate(run.updatedAt)}`}
                onClick={() => setDeleting(run)}
              >
                <Trash2 size={18} aria-hidden="true" />
              </IconButton>
            </li>
          );
        })}
      </ul>
      <DeleteRun runId={deleting?.id} onClose={() => setDeleting(undefined)} />
    </>
  );
}
