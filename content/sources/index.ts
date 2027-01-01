import type { Passage, SourceRecord } from '../../domain/library.js';

/** Filled by the group files in this folder. */
export const SOURCES: readonly SourceRecord[] = [];
export const PASSAGES: readonly Passage[] = [];

const byId = new Map(SOURCES.map((s) => [s.id, s]));
export const getSource = (id: string): SourceRecord | undefined => byId.get(id);
