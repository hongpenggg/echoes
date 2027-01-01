import type { Connection } from '../../domain/connections.js';

export const DASHES: Record<Connection['basis'], string | undefined> = {
  documented: undefined,
  tradition: '9 5',
  interpretive: '2 5',
};
