import { useRef, useState } from 'react';
import { ArrowLeft, PanelRight } from 'lucide-react';
import { useParams } from 'react-router';
import { ChallengeDialog, type ChallengeAbout } from '../components/roundtable/ChallengeDialog.js';
import { Dock, Progress } from '../components/roundtable/Dock.js';
import { Opening } from '../components/roundtable/Opening.js';
import { Entry } from '../components/roundtable/Entry.js';
import { retryPlan, speakerName } from '../components/roundtable/logic.js';
import { SidePanel } from '../components/roundtable/SidePanel.js';
import { useFollow } from '../components/roundtable/useFollow.js';
import {
  Button,
  ButtonLink,
  ConfirmDialog,
  Dialog,
  EchoMark,
  EmptyState,
  Page,
  useDocumentTitle,
} from '../components/ui/index.js';
import { getThinker } from '../content/thinkers/index.js';
import { nextSpeaker, type RoundtableSession } from '../domain/roundtable.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import { useStore } from '../services/persistence/store.js';
import {
  continueRound,
  endRoundtable,
  intervene,
  reopenRoundtable,
  requestSummary,
  roundtableStore,
  useRoundStatus,
} from '../services/roundtables.js';

export default function RoundtablePage() {
  const { id } = useParams();
  const table = useStore(roundtableStore).find((r) => r.id === id);
  if (!table) {
    return (
      <Page title="Roundtable not found">
        <EmptyState
          title="This roundtable is not on this device."
          action={<ButtonLink to="/roundtable">Set up a roundtable</ButtonLink>}
        >
          Roundtables are stored only in the browser they took place in.
        </EmptyState>
      </Page>
    );
  }
  return <Table key={table.id} table={table} />;
}

function Table({ table }: { table: RoundtableSession }) {
  useDocumentTitle(table.topic);
  const status = useRoundStatus(table.id);
  const busy = status?.state === 'speaking' || status?.state === 'summarising';
  const thinking = status?.state === 'speaking' ? nextSpeaker(table) : undefined;
  const active = table.status === 'active';
  const wide = useMediaQuery('(min-width: 1024px)');
  const [panelOpen, setPanelOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [challenge, setChallenge] = useState<ChallengeAbout | null>();
  const [highlighted, setHighlighted] = useState<string>();
  const askedForSummary = useRef(false);
  const {
    ref: scroller,
    onScroll,
    behind,
    toNewest,
  } = useFollow(`${table.messages.length} ${status?.state}`);
  // Only what arrives while the page is open is announced, not the saved history.
  const [seen] = useState(() => table.messages.length);
  const latest = table.messages.length > seen ? table.messages.at(-1) : undefined;

  const show = (messageId: string) => {
    setDrawerOpen(false);
    setHighlighted(messageId);
    // After the drawer has closed and returned focus.
    requestAnimationFrame(() => {
      const el = document.getElementById(`message-${messageId}`);
      el?.scrollIntoView({ block: 'start' });
      el?.focus({ preventScroll: true });
    });
  };
  const summary = () => {
    askedForSummary.current = true;
    setDrawerOpen(false);
    toNewest();
    void requestSummary(table.id);
  };
  const spoke = () => {
    askedForSummary.current = false;
    toNewest();
  };
  const retry = () => {
    const plan = retryPlan(table, askedForSummary.current);
    if (plan.kind === 'summary') void requestSummary(table.id);
    else void continueRound(table.id, plan.turns);
  };

  const panel = (
    <SidePanel
      table={table}
      busy={busy}
      onSummary={summary}
      onShow={show}
      onChallenge={
        active
          ? (claim) => {
              setDrawerOpen(false);
              setChallenge(claim);
            }
          : undefined
      }
    />
  );

  return (
    <div className="flex h-dvh flex-col">
      <header className="flex items-center gap-2 border-b border-line px-3 py-2 sm:gap-4 sm:px-6">
        <ButtonLink
          to="/roundtable"
          variant="quiet"
          size="sm"
          aria-label="Leave, and keep this roundtable for later"
          icon={<ArrowLeft size={20} aria-hidden="true" />}
        />
        <span className="hidden shrink-0 -space-x-2 md:flex" aria-hidden="true">
          {table.participants.map((p) => {
            const t = getThinker(p.thinkerId);
            return (
              t && (
                <EchoMark
                  key={p.thinkerId}
                  thinker={t}
                  size={36}
                  className="rounded-full bg-ink"
                  busy={p.thinkerId === thinking}
                />
              )
            );
          })}
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="line-clamp-2 text-sm font-medium sm:text-base">{table.topic}</h1>
          <p className="truncate text-sm text-mist">
            <span className="hidden sm:inline">Roundtable, </span>AI simulation
          </p>
        </div>
        <Button
          variant="quiet"
          size="sm"
          aria-expanded={wide ? panelOpen : drawerOpen}
          icon={<PanelRight size={20} aria-hidden="true" />}
          onClick={() => (wide ? setPanelOpen((o) => !o) : setDrawerOpen(true))}
        >
          <span className="sr-only sm:not-sr-only">Claims and analysis</span>
        </Button>
        {active && (
          <Button variant="secondary" size="sm" onClick={() => setConfirmEnd(true)}>
            <span>
              End<span className="sr-only"> roundtable</span>
            </span>
          </Button>
        )}
      </header>

      <div className="flex min-h-0 flex-1">
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="relative flex min-h-0 flex-1 flex-col">
            <div
              ref={scroller}
              onScroll={onScroll}
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- lets keyboards scroll the transcript
              tabIndex={0}
              role="region"
              aria-label="Transcript"
              className="min-h-0 flex-1 overflow-y-auto px-4 focus-visible:-outline-offset-2 sm:px-8"
            >
              <div className="mx-auto max-w-4xl py-4">
                {table.messages.length === 0 && <Opening table={table} />}
                {table.messages.map((m) => (
                  <Entry
                    key={m.id}
                    message={m}
                    table={table}
                    highlighted={m.id === highlighted}
                    onShow={show}
                  />
                ))}
              </div>
            </div>
            {behind && (
              <Button
                variant="secondary"
                size="sm"
                className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-slate"
                onClick={toNewest}
              >
                Jump to the newest
              </Button>
            )}
          </div>
          <p aria-live="polite" className="sr-only">
            {latest && `${speakerName(latest.speakerId)}: ${latest.text}`}
          </p>
          <div className="border-t border-line bg-ink px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-8">
            <div className="mx-auto max-w-4xl sm:pl-40">
              {active ? (
                <Dock
                  table={table}
                  status={status}
                  onRetry={retry}
                  onSummary={summary}
                  onChallenge={() => setChallenge(null)}
                  onSpoke={spoke}
                />
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <div className="w-full empty:hidden">
                    <Progress table={table} status={status} onRetry={retry} />
                  </div>
                  <p className="mr-auto text-sm text-mist">This roundtable has ended.</p>
                  <Button variant="secondary" onClick={() => reopenRoundtable(table.id)}>
                    Reopen it
                  </Button>
                  <ButtonLink to="/roundtable">Set up another</ButtonLink>
                </div>
              )}
            </div>
          </div>
        </div>
        {wide && panelOpen && (
          <aside
            aria-label="Claims and analysis"
            className="hidden w-92 shrink-0 overflow-y-auto lg:block border-l border-line px-5 py-2 xl:w-100"
          >
            {panel}
          </aside>
        )}
      </div>

      {!wide && (
        <Dialog
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          title="Claims and analysis"
          variant="drawer"
        >
          {panel}
        </Dialog>
      )}
      <ChallengeDialog
        table={table}
        about={challenge}
        onClose={() => setChallenge(undefined)}
        onSend={(text, to) => {
          spoke();
          void intervene(table.id, text, to);
        }}
      />
      <ConfirmDialog
        open={confirmEnd}
        onClose={() => setConfirmEnd(false)}
        onConfirm={() => endRoundtable(table.id)}
        title="End this roundtable?"
        confirmLabel="End roundtable"
        cancelLabel="Keep going"
      >
        Nobody will speak again unless you reopen it. The transcript and claims are kept.
      </ConfirmDialog>
    </div>
  );
}
