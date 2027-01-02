import { z } from 'zod';
import {
  beliefSchema,
  JOURNAL_TYPES,
  journalEntrySchema,
  type BeliefRecord,
  type BeliefRevision,
  type JournalEntry,
  type JournalType,
} from '../domain/journal.js';
import { createStore, salvageList } from './persistence/store.js';

/**
 * Journal entries and beliefs stay in this browser. No module that talks to the
 * API imports this file, and a test keeps it that way.
 */
export const journalStore = createStore<JournalEntry[]>({
  key: 'journal',
  version: 1,
  schema: z.array(journalEntrySchema),
  initial: () => [],
  salvage: salvageList(journalEntrySchema),
});

export const beliefStore = createStore<BeliefRecord[]>({
  key: 'beliefs',
  version: 1,
  schema: z.array(beliefSchema),
  initial: () => [],
  salvage: salvageList(beliefSchema),
});

const noLinks = (): JournalEntry['links'] => ({
  sessionIds: [],
  thinkerIds: [],
  topicIds: [],
  lessonIds: [],
  sourceIds: [],
});

export function createEntry(
  type: JournalType,
  fields: { title?: string; body?: string; links?: Partial<JournalEntry['links']> } = {},
): JournalEntry {
  const now = Date.now();
  const entry: JournalEntry = {
    id: crypto.randomUUID(),
    type,
    title: fields.title ?? '',
    body: fields.body ?? '',
    tags: [],
    createdAt: now,
    updatedAt: now,
    archived: false,
    links: { ...noLinks(), ...fields.links },
  };
  journalStore.update((all) => [entry, ...all]);
  return entry;
}

export function updateEntry(
  id: string,
  change: Partial<Omit<JournalEntry, 'id' | 'createdAt' | 'updatedAt'>>,
): void {
  journalStore.update((all) =>
    all.map((e) => (e.id === id ? { ...e, ...change, updatedAt: Date.now() } : e)),
  );
}

export function deleteEntry(id: string): void {
  journalStore.update((all) => all.filter((e) => e.id !== id));
}

export function filterEntries(
  entries: readonly JournalEntry[],
  filter: { query?: string; type?: JournalType; tag?: string; archived?: boolean },
): JournalEntry[] {
  const words = (filter.query ?? '').toLowerCase().split(/\s+/).filter(Boolean);
  return entries
    .filter((e) => e.archived === (filter.archived ?? false))
    .filter((e) => !filter.type || e.type === filter.type)
    .filter((e) => !filter.tag || e.tags.includes(filter.tag))
    .filter((e) => {
      const text = `${e.title} ${e.body} ${e.tags.join(' ')}`.toLowerCase();
      return words.every((w) => text.includes(w));
    })
    .sort((a, b) => b.updatedAt - a.updatedAt);
}

export function journalToMarkdown(entries: readonly JournalEntry[]): string {
  return [
    '# Journal',
    '',
    ...entries.flatMap((e) => [
      `## ${e.title || 'Untitled'}`,
      '',
      `${JOURNAL_TYPES[e.type]}, ${new Date(e.createdAt).toISOString().slice(0, 10)}${
        e.tags.length ? `. Tags: ${e.tags.join(', ')}` : ''
      }`,
      '',
      e.body,
      '',
    ]),
  ].join('\n');
}

/* ---------- beliefs ---------- */

export function createBelief(
  fields: Pick<BeliefRecord, 'question' | 'initialPosition' | 'confidence'> &
    Partial<Pick<BeliefRecord, 'tags' | 'revisitAt'>>,
): BeliefRecord {
  const now = Date.now();
  const belief: BeliefRecord = {
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
    revisions: [],
    ...fields,
    tags: fields.tags ?? [],
  };
  beliefStore.update((all) => [belief, ...all]);
  return belief;
}

/** Earlier positions are never edited, so the timeline stays honest. */
export function reviseBelief(
  id: string,
  revision: Omit<BeliefRevision, 'id' | 'createdAt'>,
  revisitAt?: number,
): void {
  const now = Date.now();
  beliefStore.update((all) =>
    all.map((b) => {
      if (b.id !== id) return b;
      const { revisitAt: _previous, ...rest } = b;
      return {
        ...rest,
        updatedAt: now,
        ...(revisitAt ? { revisitAt } : {}),
        revisions: [...b.revisions, { ...revision, id: crypto.randomUUID(), createdAt: now }],
      };
    }),
  );
}

export function setRevisit(id: string, revisitAt: number | undefined): void {
  beliefStore.update((all) =>
    all.map((b) => {
      if (b.id !== id) return b;
      const { revisitAt: _previous, ...rest } = b;
      return revisitAt ? { ...rest, revisitAt } : rest;
    }),
  );
}

export function deleteBelief(id: string): void {
  beliefStore.update((all) => all.filter((b) => b.id !== id));
}

export const currentPosition = (b: BeliefRecord) =>
  b.revisions.at(-1)?.position ?? b.initialPosition;
export const currentConfidence = (b: BeliefRecord) =>
  b.revisions.at(-1)?.confidence ?? b.confidence;
export const dueBeliefs = (all: readonly BeliefRecord[], now = Date.now()) =>
  all.filter((b) => b.revisitAt !== undefined && b.revisitAt <= now);
