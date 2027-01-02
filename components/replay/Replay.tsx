import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import type { ThinkerSummary } from '../../domain/thinkers.js';
import { argumentMessages, type DebateSession } from '../../domain/session.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { EmptyState, Button, Notice } from '../ui/index.js';
import { Controls, Filters } from './Controls.js';
import { JumpList } from './JumpList.js';
import { filterTurns, marksFor, ownsArrowKeys, stepFrom, type TurnFilter } from './model.js';
import { Turn } from './Turn.js';

export function Replay({
  session,
  thinker,
}: {
  session: DebateSession;
  thinker: ThinkerSummary | undefined;
}) {
  const [params, setParams] = useSearchParams();
  const [filter, setFilter] = useState<TurnFilter>('all');
  const wide = useMediaQuery('(min-width: 1280px)');
  const still = useMediaQuery('(prefers-reduced-motion: reduce)');
  const requested = params.get('turn');
  const all = session.messages;
  const current = all.find((m) => m.id === requested) ?? all[0]!;
  const visible = filterTurns(session, filter);
  const marks = marksFor(session);
  const rewritable = new Set(argumentMessages(session).map((m) => m.id));
  const turnOf = (id: string) => all.findIndex((m) => m.id === id) + 1;

  const select = (id: string) => setParams({ turn: id }, { replace: true });
  const step = (by: 1 | -1) => {
    const next = stepFrom(all, visible, current.id, by);
    if (next) select(next);
  };
  const jump = (id: string) => {
    if (!visible.some((m) => m.id === id)) setFilter('all');
    select(id);
  };
  const choose = (next: TurnFilter) => {
    setFilter(next);
    const turns = filterTurns(session, next);
    if (turns[0] && !turns.some((m) => m.id === current.id)) select(turns[0].id);
  };

  const onKey = useRef(step);
  useEffect(() => {
    onKey.current = step;
  });
  useEffect(() => {
    const listen = (e: KeyboardEvent) => {
      const by = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!by || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || ownsArrowKeys(e.target))
        return;
      e.preventDefault();
      onKey.current(by);
    };
    window.addEventListener('keydown', listen);
    return () => window.removeEventListener('keydown', listen);
  }, []);

  // Follows the selected turn, including one named in the address.
  useEffect(() => {
    if (!requested) return;
    document
      .getElementById(`turn-${requested}`)
      ?.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' });
  }, [requested, still]);

  const jumps = marks.length > 0 && (
    <JumpList marks={marks} turnOf={turnOf} current={current.id} onJump={jump} />
  );
  const missing = !session.evaluation && (
    <p className="mt-3 text-sm text-mist">
      Ask for feedback in the report to mark your strongest and least supported arguments here.
    </p>
  );

  return (
    <div className="grid items-start gap-x-10 xl:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="min-w-0 max-w-4xl">
        {requested && requested !== current.id && (
          <Notice>That turn is not in this debate, so the replay starts at the beginning.</Notice>
        )}
        <div className="mb-3 space-y-3">
          <Filters value={filter} onChange={choose} />
          {!wide && (jumps || missing) && (
            <details>
              <summary className="min-h-11 py-2.5 text-sm text-beam">Jump to a moment</summary>
              {jumps}
              {missing}
            </details>
          )}
        </div>
        {visible.length === 0 ? (
          <EmptyState
            title={
              filter === 'notes' ? 'You have not added any notes yet.' : 'There are no such turns.'
            }
            action={
              <Button variant="secondary" onClick={() => choose('all')}>
                Show all turns
              </Button>
            }
          >
            {filter === 'notes' && 'Choose a turn, then add a note to it.'}
          </EmptyState>
        ) : (
          <>
            <Controls
              index={visible.findIndex((m) => m.id === current.id)}
              total={visible.length}
              turn={turnOf(current.id)}
              of={all.length}
              onStep={step}
              onSeek={(i) => visible[i] && select(visible[i].id)}
            />
            <ol aria-label="Transcript">
              {visible.map((m) => (
                <li key={m.id}>
                  <Turn
                    session={session}
                    message={m}
                    thinker={thinker}
                    number={turnOf(m.id)}
                    active={m.id === current.id}
                    marks={marks.filter((x) => x.messageId === m.id)}
                    canRewrite={rewritable.has(m.id)}
                    onSelect={() => select(m.id)}
                  />
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-mist">
              Use the left and right arrow keys to move between turns. Your notes stay in this
              browser.
            </p>
          </>
        )}
      </div>
      {wide && (jumps || missing) && (
        <aside aria-label="Jump to a moment" className="sticky top-6 max-h-[90dvh] overflow-y-auto">
          <h2 className="mb-3 font-medium">Jump to a moment</h2>
          {jumps}
          {missing}
        </aside>
      )}
    </div>
  );
}
