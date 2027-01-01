import { describe, expect, it } from 'vitest';
import {
  applyRetention,
  createSession,
  deleteSession,
  draftStore,
  getSession,
  MAX_SESSIONS,
  renameSession,
  sessionStore,
  sessionTitle,
  setDraft,
} from '../../services/sessions.js';

const input = {
  thinkerId: 'socrates',
  topic: 'Justice',
  format: 'free',
  difficulty: 'standard',
} as const;
const reload = () => {
  // Rewriting the same data forces the store to decode it again, as a new page load would.
  const raw = localStorage.getItem(sessionStore.key)!;
  localStorage.setItem(sessionStore.key, `${raw} `);
};

describe('sessions', () => {
  it('never drops active debates, and drops the oldest finished first', () => {
    const base = createSession(input);
    const make = (id: string, status: 'active' | 'completed', updatedAt: number) => ({
      ...base,
      id,
      status,
      updatedAt,
    });
    const all = [
      make('new', 'completed', 30),
      make('a1', 'active', 1),
      make('old', 'completed', 10),
      make('mid', 'completed', 20),
    ];
    expect(applyRetention(all, 3).map((s) => s.id)).toEqual(['new', 'a1', 'mid']);
    expect(applyRetention(all, 1).map((s) => s.id)).toEqual(['a1']);
    const active = Array.from({ length: 5 }, (_, i) => make(`${i}`, 'active', i));
    expect(applyRetention(active, 2)).toHaveLength(5);
    expect(MAX_SESSIONS).toBeGreaterThan(0);
  });

  it('keeps drafts per debate and removes empty ones', () => {
    setDraft('a', 'one');
    setDraft('b', 'two');
    setDraft('a', '');
    expect(draftStore.get()).toEqual({ b: 'two' });
  });

  it('renames, falls back to the topic, and survives a reload', () => {
    const s = createSession(input);
    renameSession(s.id, '  My title  ');
    expect(sessionTitle(getSession(s.id)!)).toBe('My title');
    renameSession(s.id, '   ');
    reload();
    expect(sessionTitle(getSession(s.id)!)).toBe('Justice');
  });

  it('does not lose the debate when a very long title is given', () => {
    const s = createSession(input);
    renameSession(s.id, 'x'.repeat(500));
    reload();
    expect(getSession(s.id)).toBeDefined();
  });

  it('deletes the debate and its draft only', () => {
    const a = createSession(input);
    const b = createSession(input);
    setDraft(a.id, 'draft a');
    setDraft(b.id, 'draft b');
    deleteSession(a.id);
    expect(getSession(a.id)).toBeUndefined();
    expect(getSession(b.id)).toBeDefined();
    expect(draftStore.get()).toEqual({ [b.id]: 'draft b' });
  });
});
