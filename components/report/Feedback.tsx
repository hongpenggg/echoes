import { argumentMessages, type DebateSession } from '../../domain/session.js';
import { useAction } from '../../hooks/useAction.js';
import { canEvaluate, evaluateSession } from '../../services/debate/orchestrator.js';
import { Button, ErrorNotice, Working } from '../ui/index.js';
import { Findings } from './Findings.js';
import { Note } from './Note.js';
import type { Source } from './Quote.js';
import { SkillProfile } from './SkillProfile.js';

/** Asks for the review only when the user does: every request costs money. */
export function Feedback({ session, source }: { session: DebateSession; source: Source }) {
  const { evaluation } = session;
  const { run, busy, error } = useAction(async (signal) => {
    await evaluateSession(session.id, signal);
  });
  const ready = canEvaluate(session);
  const stale =
    evaluation !== undefined && session.messages.some((m) => m.timestamp > evaluation.evaluatedAt);

  const request = (label: string) => (
    <>
      {busy ? (
        <Working>The reviewer is reading your debate</Working>
      ) : (
        !error && <Button onClick={() => void run()}>{label}</Button>
      )}
      {error && (
        <ErrorNotice error={error} onRetry={error.retryable ? () => void run() : undefined} />
      )}
    </>
  );

  if (!evaluation) {
    return (
      <Note title="Feedback">
        <div className="measure space-y-4">
          {ready ? (
            <>
              <p>
                A reviewer, separate from your opponent, reads only this transcript and comments on
                how you argued. It is an AI estimate, not a verdict.
              </p>
              {request('Get feedback')}
            </>
          ) : (
            <p>
              There is nothing to review yet. Feedback needs at least one argument from you and a
              reply to it.
            </p>
          )}
        </div>
      </Note>
    );
  }

  return (
    <>
      <div className="measure mb-8 space-y-4">
        <p className="text-sm text-mist">
          AI coaching feedback on this one debate. It is an estimate, and not a measure of your
          intelligence.
          {evaluation.truncated &&
            ' The debate was too long to send whole, so the earliest turns were not reviewed.'}
        </p>
        {stale && (
          <>
            <p>You have added to the debate since this feedback was written.</p>
            {request('Update the feedback')}
          </>
        )}
      </div>
      <Findings
        evaluation={evaluation}
        source={source}
        rewriteHref={(id) =>
          argumentMessages(session).some((m) => m.id === id)
            ? `/debate/${session.id}/replay?turn=${encodeURIComponent(id)}&rewrite=1`
            : undefined
        }
      />
      <SkillProfile evaluation={evaluation} source={source} />
    </>
  );
}
