import { JOURNAL_LIMITS, JOURNAL_TYPES, type JournalType } from '../../domain/journal.js';
import type { JournalEntry } from '../../domain/journal.js';

export const isJournalType = (v: string | null): v is JournalType =>
  v !== null && Object.hasOwn(JOURNAL_TYPES, v);

const PREFILL = ['type', 'session', 'thinker', 'lesson'] as const;
export const hasPrefill = (params: URLSearchParams) => PREFILL.some((p) => params.has(p));

/** What a link such as ?type=reflection&session=abc asks a new entry to start with. */
export function prefillFrom(params: URLSearchParams) {
  const type = params.get('type');
  const ids = (name: string) => params.getAll(name).filter(Boolean);
  return {
    type: isJournalType(type) ? type : ('idea' as JournalType),
    title: '',
    body: '',
    tags: [] as string[],
    links: {
      sessionIds: ids('session'),
      thinkerIds: ids('thinker'),
      topicIds: [],
      lessonIds: ids('lesson'),
      sourceIds: [],
    } satisfies JournalEntry['links'],
  };
}

/** "Free will, ethics," as typed, turned into at most twelve distinct tags. */
export function parseTags(text: string): string[] {
  const tags = text
    .split(',')
    .map((t) => t.trim().slice(0, JOURNAL_LIMITS.tag).trim())
    .filter(Boolean);
  return [...new Set(tags)].slice(0, JOURNAL_LIMITS.tags);
}
