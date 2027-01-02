import { useParams, useSearchParams } from 'react-router';
import { Replay } from '../components/replay/Replay.js';
import { RewriteWorkspace } from '../components/rewrite/RewriteWorkspace.js';
import { ButtonLink, EmptyState, Page } from '../components/ui/index.js';
import { getThinker } from '../content/thinkers/index.js';
import { argumentMessages } from '../domain/session.js';
import { useStore } from '../services/persistence/store.js';
import { sessionStore, sessionTitle } from '../services/sessions.js';

export default function ReplayPage() {
  const { sessionId } = useParams();
  const [params] = useSearchParams();
  const session = useStore(sessionStore).find((s) => s.id === sessionId);
  if (!session) {
    return (
      <Page title="Debate not found">
        <EmptyState
          title="This debate is not on this device."
          action={<ButtonLink to="/arena">Start a new debate</ButtonLink>}
        >
          Debates are stored only in the browser they took place in.
        </EmptyState>
      </Page>
    );
  }

  const thinker = getThinker(session.thinkerId);
  const rewriting =
    params.get('rewrite') === '1'
      ? argumentMessages(session).find((m) => m.id === params.get('turn'))
      : undefined;

  if (rewriting) {
    return (
      <Page
        title="Rewrite your argument"
        lead="Pick one thing to improve and try again. The debate itself stays as you said it."
        actions={
          <ButtonLink to={`?turn=${encodeURIComponent(rewriting.id)}`} variant="secondary">
            Back to the replay
          </ButtonLink>
        }
      >
        <RewriteWorkspace key={rewriting.id} session={session} message={rewriting} />
      </Page>
    );
  }

  return (
    <Page
      title={`Replay: ${sessionTitle(session)}`}
      lead={`Go back through your debate with ${thinker?.name ?? 'an unknown figure'} (AI simulation), one turn at a time.`}
      actions={
        <ButtonLink to={`/debate/${session.id}/report`} variant="secondary">
          Open the report
        </ButtonLink>
      }
    >
      {session.messages.length === 0 ? (
        <EmptyState
          title="Nothing has been said in this debate yet."
          action={<ButtonLink to={`/debate/${session.id}`}>Go to the debate</ButtonLink>}
        />
      ) : (
        <Replay key={session.id} session={session} thinker={thinker} />
      )}
    </Page>
  );
}
