import type { Passage } from '../../domain/library.js';
import { PASSAGES } from './index.js';

const byId = new Map(PASSAGES.map((p) => [p.id, p]));
export const getPassage = (id: string): Passage | undefined => byId.get(id);
export const passagesBy = (thinkerId: string): Passage[] =>
  PASSAGES.filter((p) => p.thinkerIds.includes(thinkerId));
