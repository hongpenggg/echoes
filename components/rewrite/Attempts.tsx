import { REVISION_OBJECTIVES, type RevisionFeedback } from '../../domain/analysis.js';
import type { ArgumentRevision } from '../../domain/session.js';
import { Button } from '../ui/index.js';

const MET = {
  yes: 'Objective met',
  partly: 'Objective partly met',
  no: 'Objective not met yet',
} as const;

const when = new Intl.DateTimeFormat(undefined, {
  day: 'numeric',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
});

function Points({ title, items }: { title: string; items: readonly string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h4 className="font-medium">{title}</h4>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-mist marker:text-edge">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

function Verdict({ feedback }: { feedback: RevisionFeedback }) {
  return (
    <div className="measure mt-5 space-y-3 text-sm">
      <h3 className="text-base font-medium">{MET[feedback.objectiveMet]}</h3>
      <p>{feedback.explanation}</p>
      <Points title="What improved" items={feedback.improved} />
      <Points title="Still weak" items={feedback.remaining} />
      <p className="text-xs text-mist">AI coaching on this one rewrite. It is an estimate.</p>
    </div>
  );
}

function Version({ title, text, mine }: { title: string; text: string; mine?: boolean }) {
  return (
    <div className={`border-l-2 pl-4 ${mine ? 'border-signal' : 'border-edge'}`}>
      <h3 className="text-sm font-medium">{title}</h3>
      <p className="mt-1 whitespace-pre-wrap">{text}</p>
    </div>
  );
}

/** Every attempt, newest first, each set beside the original. */
export function Attempts({
  original,
  attempts,
  busy,
  onAsk,
}: {
  original: string;
  attempts: readonly ArgumentRevision[];
  busy: boolean;
  onAsk: (attempt: ArgumentRevision) => void;
}) {
  if (attempts.length === 0) return null;
  const newest = attempts.at(-1)!.id;
  return (
    <section aria-labelledby="attempts" className="mt-12">
      <h2 id="attempts" className="mb-3 text-xl">
        Your attempts
      </h2>
      <ol reversed className="border-b border-line">
        {attempts.toReversed().map((a, i) => (
          <li key={a.id} className="border-t border-line">
            <details open={a.id === newest}>
              <summary className="min-h-11 py-3 text-sm hover:text-beam">
                Attempt {attempts.length - i}: {REVISION_OBJECTIVES[a.objective].toLowerCase()},{' '}
                <span className="text-mist">
                  {when.format(a.createdAt)}.{' '}
                  {a.feedback ? MET[a.feedback.objectiveMet] : 'No feedback yet'}
                </span>
              </summary>
              <div className="pb-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <Version title="Original" text={original} />
                  <Version title="Rewrite" text={a.text} mine />
                </div>
                {a.feedback ? (
                  <Verdict feedback={a.feedback} />
                ) : (
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-4"
                    disabled={busy}
                    onClick={() => onAsk(a)}
                  >
                    Get feedback on this attempt
                  </Button>
                )}
              </div>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
