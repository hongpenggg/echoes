import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, PanelRight } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';
import { AnalysisPanel } from '../components/debate/AnalysisPanel.js';
import { Composer } from '../components/debate/Composer.js';
import { Message } from '../components/debate/Message.js';
import { StageTrack } from '../components/debate/StageTrack.js';
import {
  Button,
  ButtonLink,
  ConfirmDialog,
  Dialog,
  EchoMark,
  EmptyState,
  ErrorNotice,
  Notice,
  Page,
  useDocumentTitle,
  Working,
} from '../components/ui/index.js';
import { getThinker } from '../content/thinkers/index.js';
import { isComplete } from '../domain/formats.js';
import { pendingUserMessage, positionLabel, type DebateSession } from '../domain/session.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import {
  canEvaluate,
  endDebate,
  retryReply,
  useTurnStatus,
  withdrawPending,
} from '../services/debate/orchestrator.js';
import { useStore } from '../services/persistence/store.js';
import { sessionStore } from '../services/sessions.js';

export default function DebatePage() {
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
  return <Workspace key={session.id} session={session} />;
}

function Workspace({ session }: { session: DebateSession }) {
  const navigate = useNavigate();
  const thinker = getThinker(session.thinkerId);
  const title = session.proposition ?? session.topic;
  useDocumentTitle(title);
  const status = useTurnStatus(session.id);
  const pending = pendingUserMessage(session);
  const waiting = status?.state === 'waiting';
  const finished = isComplete(session.format, session.progress);
  const wide = useMediaQuery('(min-width: 1024px)');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const count = session.messages.length;

  useEffect(() => {
    if (count > 0) endRef.current?.scrollIntoView({ block: 'end', behavior: 'smooth' });
  }, [count, waiting]);

  const end = () => {
    endDebate(session.id);
    void navigate(`/debate/${session.id}/report`);
  };

  return (
    <div className="flex h-dvh flex-col">
      <header className="border-b border-line px-3 pt-2 pb-3 sm:px-6">
        <div className="flex items-center gap-2 sm:gap-4">
          <ButtonLink
            to="/"
            variant="quiet"
            size="sm"
            aria-label="Leave, and keep this debate for later"
            icon={<ArrowLeft size={20} aria-hidden="true" />}
          />
          {thinker && <EchoMark thinker={thinker} size={40} busy={waiting} />}
          <div className="min-w-0 flex-1">
            <h1 className="truncate font-medium">{title}</h1>
            <p className="truncate text-sm text-mist">
              {thinker?.name}, AI simulation
              {positionLabel(session) && `. Your position: ${positionLabel(session)}`}
            </p>
          </div>
          <Button
            variant="quiet"
            size="sm"
            aria-expanded={wide ? panelOpen : drawerOpen}
            icon={<PanelRight size={20} aria-hidden="true" />}
            onClick={() => (wide ? setPanelOpen((o) => !o) : setDrawerOpen(true))}
          >
            <span className="sr-only sm:not-sr-only">Notes</span>
          </Button>
          {session.status === 'active' ? (
            <Button
              variant="secondary"
              size="sm"
              disabled={waiting}
              onClick={() => (finished ? end() : setConfirmEnd(true))}
            >
              <span>
                End<span className="sr-only sm:not-sr-only"> debate</span>
              </span>
            </Button>
          ) : (
            <ButtonLink to={`/debate/${session.id}/report`} variant="secondary" size="sm">
              Report
            </ButtonLink>
          )}
        </div>
        <div className="mt-3 px-1 empty:hidden">
          <StageTrack session={session} />
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <div className="flex min-w-0 flex-1 flex-col">
          <div
            // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- lets keyboards scroll the transcript
            tabIndex={0}
            role="region"
            aria-label="Transcript"
            className="min-h-0 flex-1 overflow-y-auto px-4 focus-visible:-outline-offset-2 sm:px-8"
          >
            <div className="mx-auto max-w-4xl py-4">
              {count === 0 && thinker && (
                <div className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:py-16">
                  <EchoMark thinker={thinker} size={148} />
                  <div className="measure">
                    <p className="text-lg">
                      You are about to debate a simulation of {thinker.name}.
                    </p>
                    <p className="mt-2 text-mist">
                      An AI model writes every reply. It draws on what is known of{' '}
                      {thinker.category === 'historical_person' ? 'their views' : 'the character'},
                      and it can be wrong. Nothing here is a quotation.
                    </p>
                  </div>
                </div>
              )}
              {session.messages.map((m) => (
                <Message key={m.id} message={m} thinker={thinker} />
              ))}
              {waiting && (
                <div className="py-5 sm:pl-40">
                  <Working>
                    {pending?.intent === 'restate'
                      ? 'Checking your restatement'
                      : `Waiting for ${thinker?.name ?? 'a reply'}`}
                  </Working>
                </div>
              )}
              {pending && !waiting && session.status === 'active' && (
                <div className="measure py-4 sm:ml-40">
                  <ErrorNotice
                    title="Your message has no reply yet"
                    error={
                      status?.state === 'failed'
                        ? status.error
                        : { message: 'The page was closed before the reply arrived.' }
                    }
                    onRetry={
                      status?.state === 'failed' && !status.error.retryable
                        ? undefined
                        : () => void retryReply(session.id)
                    }
                    extraActions={
                      <Button size="sm" variant="quiet" onClick={() => withdrawPending(session.id)}>
                        Edit my message
                      </Button>
                    }
                  />
                </div>
              )}
              <div ref={endRef} />
            </div>
          </div>

          <div className="border-t border-line bg-ink px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-8">
            <div className="mx-auto max-w-4xl sm:pl-40">
              {session.status !== 'active' ? (
                <Notice>This debate has ended. You can read it, but not add to it.</Notice>
              ) : finished ? (
                <div className="flex flex-wrap items-center gap-4">
                  <p className="text-sm text-mist">All rounds are complete.</p>
                  <Button onClick={end}>Review the debate</Button>
                </div>
              ) : (
                <Composer session={session} disabled={waiting || Boolean(pending)} />
              )}
            </div>
          </div>
        </div>

        {wide && panelOpen && (
          <aside
            aria-label="Debate notes"
            className="w-92 shrink-0 overflow-y-auto border-l border-line px-5 py-3 xl:w-100"
          >
            <AnalysisPanel session={session} />
          </aside>
        )}
      </div>

      {!wide && (
        <Dialog
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          title="Notes"
          variant="drawer"
        >
          <AnalysisPanel session={session} />
        </Dialog>
      )}
      <ConfirmDialog
        open={confirmEnd}
        onClose={() => setConfirmEnd(false)}
        onConfirm={end}
        title="End this debate?"
        confirmLabel="End debate"
        cancelLabel="Keep debating"
      >
        {canEvaluate(session)
          ? 'You will go to the report, where you can ask for feedback on your argument. You can reopen the debate later.'
          : 'You have not had a full exchange yet, so there will be nothing to give feedback on. You can reopen the debate later.'}
      </ConfirmDialog>
    </div>
  );
}
