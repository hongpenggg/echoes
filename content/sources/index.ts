import type { Passage, SourceRecord } from '../../domain/library.js';
import * as ancient from './ancient.js';
import * as modern from './modern.js';
import * as contemporary from './contemporary.js';
import * as scenarios from './scenarios.js';
import * as connections from './connections.js';

/** Long text, so load this from lazy components only. */
export const SOURCES: readonly SourceRecord[] = [
  ...ancient.SOURCES,
  ...modern.SOURCES,
  ...contemporary.SOURCES,
  ...scenarios.SOURCES,
  ...connections.SOURCES,
];
export const PASSAGES: readonly Passage[] = [
  ...ancient.PASSAGES,
  ...modern.PASSAGES,
  ...contemporary.PASSAGES,
  ...scenarios.PASSAGES,
  ...connections.PASSAGES,
];

const byId = new Map(SOURCES.map((s) => [s.id, s]));
export const getSource = (id: string): SourceRecord | undefined => byId.get(id);
