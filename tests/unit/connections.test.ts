import { describe, expect, it } from 'vitest';
import {
  connectionsOf,
  filterConnections,
  isDirected,
  layoutAround,
  layoutByTime,
  NO_CONNECTION_FILTERS,
  NODE_HEIGHT,
  nodesIn,
  sentence,
  toMapNodes,
} from '../../components/connections/model.js';
import { CONNECTIONS, NODES } from '../../content/connections/index.js';
import * as ancient from '../../content/sources/ancient.js';
import * as connections from '../../content/sources/connections.js';
import * as contemporary from '../../content/sources/contemporary.js';
import * as modern from '../../content/sources/modern.js';
import * as scenarios from '../../content/sources/scenarios.js';
import { getThinker } from '../../content/thinkers/index.js';
import { connectionNodeSchema, connectionSchema } from '../../domain/connections.js';

const SOURCE_IDS = [ancient, modern, contemporary, scenarios, connections].flatMap((m) =>
  m.SOURCES.map((s) => s.id),
);
const ALL = toMapNodes(NODES, CONNECTIONS, getThinker);
const label = (id: string) => ALL.find((n) => n.id === id)?.label ?? id;

describe('connection data', () => {
  it('matches the schema', () => {
    for (const n of NODES) expect(connectionNodeSchema.safeParse(n).success, n.id).toBe(true);
    for (const c of CONNECTIONS) expect(connectionSchema.safeParse(c).success, c.id).toBe(true);
    expect(CONNECTIONS.length).toBeGreaterThanOrEqual(25);
    expect(CONNECTIONS.length).toBeLessThanOrEqual(45);
  });

  it('has unique ids and joins each pair once, never to itself', () => {
    const ids = [...NODES.map((n) => n.id), ...CONNECTIONS.map((c) => c.id)];
    expect(new Set(ids).size).toBe(ids.length);
    const pairs = CONNECTIONS.map((c) => [c.from, c.to].sort().join(' '));
    expect(new Set(pairs).size).toBe(pairs.length);
    expect(CONNECTIONS.filter((c) => c.from === c.to)).toEqual([]);
  });

  it('points only at nodes and sources that exist, with every node connected', () => {
    const nodes = new Set(NODES.map((n) => n.id));
    for (const c of CONNECTIONS) {
      expect(nodes.has(c.from), c.id).toBe(true);
      expect(nodes.has(c.to), c.id).toBe(true);
    }
    for (const item of [...NODES, ...CONNECTIONS]) {
      for (const id of item.sourceIds) expect(SOURCE_IDS, item.id).toContain(id);
    }
    for (const n of NODES) {
      expect(connectionsOf(CONNECTIONS, n.id).length, n.id).toBeGreaterThan(0);
      if (n.type === 'thinker') expect(getThinker(n.id)?.name).toBe(n.label);
      else expect(n.sourceIds.length, n.id).toBeGreaterThan(0);
    }
  });

  it('says of every comparison that no influence is claimed', () => {
    for (const c of CONNECTIONS.filter((c) => c.basis === 'interpretive')) {
      expect(c.description, c.id).toMatch(/no .*influence.* is claimed/i);
    }
  });
});

describe('connection logic', () => {
  const filter = (patch: object, matching: Set<string> | null = null) =>
    filterConnections(CONNECTIONS, { ...NO_CONNECTION_FILTERS, ...patch }, label, matching);

  it('reads a connection in its direction', () => {
    const taught = CONNECTIONS.find((c) => c.type === 'taught')!;
    expect(sentence(taught, label)).toBe('Socrates taught Plato');
    expect(isDirected('knew')).toBe(false);
    expect(isDirected('critiqued')).toBe(true);
  });

  it('filters by type, basis, words without accents, and matching figures', () => {
    expect(filter({ type: 'taught' })).toHaveLength(1);
    expect(filter({ basis: 'interpretive' }).every((c) => c.basis === 'interpretive')).toBe(true);
    expect(filter({ query: 'niccolo caesar' }).map((c) => c.type)).toEqual(['critiqued']);
    const found = filter({}, new Set(['sherlock']));
    expect(found.map((c) => c.to)).toEqual(['feynman']);
    expect(nodesIn(ALL, found).map((n) => n.id)).toEqual(['feynman', 'sherlock']);
  });

  it('dates ideas and works from the people tied to them', () => {
    expect(ALL.find((n) => n.id === 'huckleberry-finn')?.year).toBe(1867);
    expect(ALL.find((n) => n.id === 'sherlock')?.year).toBeNull();
  });

  const apart = (positions: Map<string, { x: number; y: number }>) => {
    const list = [...positions.values()];
    return list.every((a, i) =>
      list.slice(i + 1).every((b) => a.x !== b.x || Math.abs(a.y - b.y) >= NODE_HEIGHT),
    );
  };

  it('lays time out from left to right without overlap', () => {
    const { columns, positions } = layoutByTime(ALL, CONNECTIONS);
    expect(positions.size).toBe(ALL.length);
    expect(apart(positions)).toBe(true);
    expect(positions.get('socrates')!.x).toBeLessThan(positions.get('kant')!.x);
    expect(columns.at(-1)?.label).toBe('Invented characters');
  });

  it('puts a focused node between what came before and after', () => {
    const near = connectionsOf(CONNECTIONS, 'nietzsche');
    const { positions } = layoutAround(nodesIn(ALL, near), 'nietzsche');
    const x = (id: string) => positions.get(id)!.x;
    expect(x('plato')).toBeLessThan(x('nietzsche'));
    expect(x('existentialism')).toBeGreaterThan(x('nietzsche'));
    expect(apart(positions)).toBe(true);
  });
});
