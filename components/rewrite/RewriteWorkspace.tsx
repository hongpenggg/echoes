import { useState } from 'react';
import { REVISION_OBJECTIVES, type RevisionObjective } from '../../domain/analysis.js';
import { LIMITS } from '../../domain/limits.js';
import type { ArgumentRevision, DebateMessage, DebateSession } from '../../domain/session.js';
import { useAction } from '../../hooks/useAction.js';
import { saveAttempt, setFeedback } from '../../services/annotations.js';
import { debateApi } from '../../services/debate/debateClient.js';
import { useStore } from '../../services/persistence/store.js';
import { draftStore, setDraft } from '../../services/sessions.js';
import { Button, ChoiceList, ErrorNotice, TextArea, Working } from '../ui/index.js';
import { Attempts } from './Attempts.js';
import { Coaching } from './Coaching.js';
import { answering, coachingFor, rewriteContext } from './context.js';

const OBJECTIVES = Object.entries(REVISION_OBJECTIVES).map(([value, label]) => ({
  value: value as RevisionObjective,
  label,
}));

export function RewriteWorkspace({
  session,
  message,
}: {
  session: DebateSession;
  message: DebateMessage;
}) {
  const attempts = session.revisions.filter((r) => r.messageId === message.id);
  const draftKey = `${session.id}:rewrite:${message.id}`;
  const text = useStore(draftStore)[draftKey] ?? '';
  const [objective, setObjective] = useState(attempts.at(-1)?.objective);
  const [problem, setProblem] = useState<string>();
  const [asked, setAsked] = useState<ArgumentRevision>();

  const { run, busy, error } = useAction(
    async (signal, attempt: Pick<ArgumentRevision, 'objective' | 'text'>) => {
      const id = saveAttempt(session, { messageId: message.id, ...attempt });
      const context = rewriteContext(session, message.id);
      const feedback = await debateApi.rewrite(
        {
          topic: session.topic,
          objective: attempt.objective,
          ...(context ? { context } : {}),
          original: message.text.slice(0, LIMITS.messageChars),
          revision: attempt.text,
        },
        signal,
      );
      setFeedback(session.id, id, feedback);
    },
  );

  const ask = (attempt: Pick<ArgumentRevision, 'objective' | 'text'>) => {
    setAsked({ id: '', messageId: message.id, createdAt: 0, ...attempt });
    void run(attempt);
  };

  const submit = () => {
    const revision = text.trim();
    const wrong = !objective
      ? 'Choose what you want to improve first.'
      : !revision
        ? 'Write your new version first.'
        : revision === message.text.trim()
          ? 'This is the same as your original. Change something first.'
          : undefined;
    setProblem(wrong);
    if (!wrong && objective) ask({ objective, text: revision });
  };

  const before = answering(session, message.id);

  return (
    <div className="max-w-5xl">
      <Coaching points={coachingFor(session, message.id)} />
      {before && (
        <details className="mb-8 border-y border-line">
          <summary className="min-h-11 py-3 text-sm text-beam">What you were answering</summary>
          <p className="measure pb-4 whitespace-pre-wrap text-mist">{before.text}</p>
        </details>
      )}
      <form
        noValidate
        className="space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <ChoiceList
          legend="What do you want to improve?"
          name="objective"
          value={objective}
          onChange={setObjective}
          options={OBJECTIVES}
          columns={3}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <section aria-labelledby="original">
            <h2 id="original" className="mb-1.5 text-sm font-medium">
              Your original
            </h2>
            <p className="border-l-2 border-edge py-1 pl-4 whitespace-pre-wrap">{message.text}</p>
          </section>
          <div>
            <TextArea
              label="Your rewrite"
              value={text}
              rows={6}
              maxLength={LIMITS.messageChars}
              onChange={(e) => setDraft(draftKey, e.target.value)}
              hint="Your draft is kept in this browser."
            />
            {!text && (
              <Button
                variant="quiet"
                size="sm"
                className="mt-1 -ml-3"
                onClick={() => setDraft(draftKey, message.text.slice(0, LIMITS.messageChars))}
              >
                Start from my original
              </Button>
            )}
          </div>
        </div>
        {problem && (
          <p role="alert" className="text-sm text-ember">
            {problem}
          </p>
        )}
        {busy ? (
          <Working>The coach is reading your rewrite</Working>
        ) : (
          <div>
            <Button type="submit">Get feedback</Button>
            <p className="mt-2 text-sm text-mist">
              Sends both versions to the AI, which says whether you met your goal. It will not
              rewrite it for you.
            </p>
          </div>
        )}
        {error && (
          <ErrorNotice
            error={error}
            onRetry={error.retryable && asked ? () => ask(asked) : undefined}
          />
        )}
      </form>
      <Attempts original={message.text} attempts={attempts} busy={busy} onAsk={ask} />
    </div>
  );
}
