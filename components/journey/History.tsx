import { useState } from 'react';
import { Ellipsis } from 'lucide-react';
import { getThinker } from '../../content/thinkers/index.js';
import type { DebateSession } from '../../domain/session.js';
import { MAX_SESSIONS, sessionTitle } from '../../services/sessions.js';
import { SessionList } from '../SessionList.js';
import { Button, ButtonLink, EmptyState, IconButton, TextField, Toggle } from '../ui/index.js';
import { ManageSession } from './ManageSession.js';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'unfinished', label: 'Unfinished' },
  { id: 'finished', label: 'Finished' },
] as const;
type Filter = (typeof FILTERS)[number]['id'];

function matches(s: DebateSession, query: string): boolean {
  return [
    sessionTitle(s),
    s.topic,
    s.proposition,
    getThinker(s.thinkerId)?.name,
    ...s.messages.map((m) => m.text),
  ].some((text) => text?.toLowerCase().includes(query));
}

export function History({ sessions }: { sessions: readonly DebateSession[] }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [managing, setManaging] = useState<string>();

  if (sessions.length === 0) {
    return (
      <EmptyState
        title="You have not had a debate yet."
        action={<ButtonLink to="/arena">Start a debate</ButtonLink>}
      >
        Every debate you start is listed here, so you can return to it.
      </EmptyState>
    );
  }

  const found = [...sessions]
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .filter((s) => matches(s, query.trim().toLowerCase()));
  const groups = [
    { id: 'unfinished', title: 'Unfinished', items: found.filter((s) => s.status === 'active') },
    { id: 'finished', title: 'Finished', items: found.filter((s) => s.status !== 'active') },
  ].filter((g) => g.items.length > 0 && (filter === 'all' || filter === g.id));

  const actions = (s: DebateSession) => (
    <IconButton label={`Options for ${sessionTitle(s)}`} onClick={() => setManaging(s.id)}>
      <Ellipsis size={20} aria-hidden="true" />
    </IconButton>
  );

  return (
    <div className="max-w-4xl">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <div className="min-w-0 flex-1 basis-64">
          <TextField
            label="Search your debates"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div role="group" aria-label="Show" className="flex flex-wrap gap-2 sm:pb-1">
          {FILTERS.map((f) => (
            <Toggle key={f.id} pressed={filter === f.id} onChange={() => setFilter(f.id)}>
              {f.label}
            </Toggle>
          ))}
        </div>
      </div>

      {groups.map((g) => (
        <section key={g.id} aria-labelledby={`group-${g.id}`} className="mt-8">
          <h2 id={`group-${g.id}`} className="mb-3 text-xl">
            {g.title}
          </h2>
          <SessionList sessions={g.items} renderActions={actions} />
        </section>
      ))}
      {groups.length === 0 && (
        <EmptyState
          title="No debate matches."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setQuery('');
                setFilter('all');
              }}
            >
              Show all debates
            </Button>
          }
        />
      )}
      <p className="mt-4 text-sm text-mist">
        Echoes keeps up to {MAX_SESSIONS} debates. Beyond that the oldest finished ones are removed,
        never unfinished ones.
      </p>
      <ManageSession
        session={sessions.find((s) => s.id === managing)}
        onDone={() => setManaging(undefined)}
      />
    </div>
  );
}
