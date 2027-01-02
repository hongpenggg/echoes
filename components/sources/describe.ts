import type { SourceRecord } from '../../domain/library.js';

export const SOURCE_TYPE_WORDS: Record<SourceRecord['sourceType'], string> = {
  primary: 'Primary source: an original work',
  secondary: 'Secondary source: writing about a person or work',
  reference: 'Reference entry, like an encyclopedia article',
};

export const RIGHTS_WORDS: Record<SourceRecord['rights'], string> = {
  public_domain: 'Public domain',
  open_licence: 'Open licence',
  in_copyright: 'In copyright',
};

/** Short name for a source link. Articles often share a title, so they also name their host. */
export const sourceLabel = (s: SourceRecord) =>
  s.sourceType === 'primary' ? s.title : `${s.title} (${s.publisher})`;

export const longDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
