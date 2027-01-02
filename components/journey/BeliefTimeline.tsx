import { Link } from 'react-router';
import { CHANGE_LABELS, type BeliefRecord } from '../../domain/journal.js';
import { useStore } from '../../services/persistence/store.js';
import { sessionStore, sessionTitle } from '../../services/sessions.js';
import { longDate } from './dates.js';

/** First position to latest. Nothing here can be edited, so the record stays honest. */
export function BeliefTimeline({ belief }: { belief: BeliefRecord }) {
  const sessions = useStore(sessionStore);
  const steps = [
    {
      id: belief.id,
      at: belief.createdAt,
      heading: 'Where you started',
      position: belief.initialPosition,
      confidence: belief.confidence,
      reason: undefined,
      linkedSessionIds: [] as string[],
    },
    ...belief.revisions.map((r) => ({
      ...r,
      at: r.createdAt,
      heading: CHANGE_LABELS[r.change],
    })),
  ];

  return (
    <ol className="divide-y divide-line border-y border-line">
      {steps.map((step, i) => (
        <li key={step.id} className="grid gap-x-8 gap-y-2 py-5 sm:grid-cols-[10rem_minmax(0,1fr)]">
          <div className="text-sm text-mist">
            <p>{longDate(step.at)}</p>
            {i === steps.length - 1 && steps.length > 1 && <p className="text-beam">Latest</p>}
          </div>
          <div className="measure min-w-0">
            <h3 className="font-medium">{step.heading}</h3>
            <p className="mt-1 whitespace-pre-wrap">{step.position}</p>
            <p className="mt-2 text-sm text-mist">Your confidence: {step.confidence} out of 100.</p>
            {step.reason && (
              <p className="mt-2 text-sm whitespace-pre-wrap text-mist">Why: {step.reason}</p>
            )}
            {step.linkedSessionIds.map((id) => {
              const session = sessions.find((s) => s.id === id);
              return (
                <p key={id} className="mt-1 text-sm">
                  {session ? (
                    <Link
                      to={`/debate/${id}/report`}
                      className="inline-flex min-h-11 items-center text-beam underline-offset-4 hover:underline sm:min-h-8"
                    >
                      Debate: {sessionTitle(session)}
                    </Link>
                  ) : (
                    <span className="text-mist">The linked debate has been deleted.</span>
                  )}
                </p>
              );
            })}
          </div>
        </li>
      ))}
    </ol>
  );
}
