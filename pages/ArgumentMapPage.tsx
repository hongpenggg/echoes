import { useParams } from 'react-router';
import { MapView } from '../components/map/MapView.js';
import { isStale } from '../components/map/model.js';
import {
  Button,
  ButtonLink,
  EmptyState,
  ErrorNotice,
  Notice,
  Page,
  Working,
} from '../components/ui/index.js';
import { getThinker } from '../content/thinkers/index.js';
import type { DebateSession } from '../domain/session.js';
import { useAction } from '../hooks/useAction.js';
import { canEvaluate, mapSession } from '../services/debate/orchestrator.js';
import { useStore } from '../services/persistence/store.js';
import { sessionStore, sessionTitle } from '../services/sessions.js';

export default function ArgumentMapPage() {
  const { sessionId } = useParams();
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
  return <ArgumentMapScreen key={session.id} session={session} />;
}

function ArgumentMapScreen({ session }: { session: DebateSession }) {
  const thinker = getThinker(session.thinkerId)?.name ?? 'Opponent';
  const { run, busy, error } = useAction((signal) => mapSession(session.id, signal));
  const map = session.argumentMap;
  const ready = canEvaluate(session);
  const stale = map ? isStale(map, session.messages) : false;
  const back = session.status === 'active' ? '' : '/report';

  return (
    <Page
      title="Argument map"
      lead={
        <>
          <p className="text-chalk">{sessionTitle(session)}</p>
          <p className="text-sm">
            An AI’s reading, which can be wrong. Check it in the transcript.
          </p>
        </>
      }
      actions={
        <>
          <ButtonLink to={`/debate/${session.id}${back}`} variant="secondary">
            {back ? 'Back to the report' : 'Back to the debate'}
          </ButtonLink>
          {map && ready && !stale && (
            <Button variant="quiet" busy={busy} onClick={() => void run()}>
              Make the map again
            </Button>
          )}
        </>
      }
    >
      <div className="space-y-4">
        {busy && <Working>Reading the debate and drawing its argument</Working>}
        {error && (
          <ErrorNotice
            error={error}
            title="The map could not be made"
            onRetry={error.retryable ? () => void run() : undefined}
          />
        )}
        {map && stale && (
          <Notice
            title="The debate has moved on since this map"
            actions={
              ready && (
                <Button size="sm" busy={busy} onClick={() => void run()}>
                  Update the map
                </Button>
              )
            }
          >
            What was said most recently is not in it.
          </Notice>
        )}
        {map?.truncated && (
          <Notice>
            The debate was too long to read in full, so this map covers only part of it.
          </Notice>
        )}
        {map ? (
          <MapView
            key={map.id}
            map={map}
            thinker={thinker}
            sessionId={session.id}
            messages={session.messages}
          />
        ) : ready ? (
          <EmptyState
            title="No map of this debate yet."
            action={
              <Button busy={busy} onClick={() => void run()}>
                Make the argument map
              </Button>
            }
          >
            An AI reads the whole transcript and sets out the claims, the reasons for them and the
            objections. It takes a little while.
          </EmptyState>
        ) : (
          <EmptyState
            title="There is nothing to map yet."
            action={<ButtonLink to={`/debate/${session.id}`}>Go to the debate</ButtonLink>}
          >
            A map needs at least one argument from you and a reply to it.
          </EmptyState>
        )}
      </div>
    </Page>
  );
}
