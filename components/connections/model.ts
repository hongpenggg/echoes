/** Pure filtering, focus and layout for the connections map. */
import {
  CONNECTION_BASIS,
  NODE_TYPES,
  RELATION_TYPES,
  type Connection,
  type ConnectionNode,
} from '../../domain/connections.js';
import { lifespan, type ThinkerSummary } from '../../domain/thinkers.js';
import { normalise } from '../library/filter.js';

export interface ConnectionFilters {
  query: string;
  type: Connection['type'] | '';
  basis: Connection['basis'] | '';
  category: string;
  era: string;
  region: string;
  discipline: string;
}

export const NO_CONNECTION_FILTERS: ConnectionFilters = {
  query: '',
  type: '',
  basis: '',
  category: '',
  era: '',
  region: '',
  discipline: '',
};

/** A node joined with what is known about the figure behind it. */
export interface MapNode extends ConnectionNode {
  thinker?: ThinkerSummary;
  /** Birth year, or for ideas and works the average of the people tied to them. */
  year: number | null;
}

export function toMapNodes(
  nodes: readonly ConnectionNode[],
  connections: readonly Connection[],
  find: (id: string) => ThinkerSummary | undefined,
): MapNode[] {
  return nodes.map((node) => {
    const thinker = node.type === 'thinker' ? find(node.id) : undefined;
    if (thinker) return { ...node, thinker, year: thinker.birthYear };
    const years = neighbourIds(connections, node.id).flatMap((id) => find(id)?.birthYear ?? []);
    const year = years.length
      ? Math.round(years.reduce((sum, y) => sum + y, 0) / years.length)
      : null;
    return { ...node, year };
  });
}

export const isFictional = (n: MapNode) => n.thinker?.category === 'fictional_character';

export function kindText(node: MapNode): string {
  if (isFictional(node)) return 'Fictional character';
  return (node.thinker && lifespan(node.thinker)) || NODE_TYPES[node.type];
}

export function sentence(c: Connection, label: (id: string) => string): string {
  const to = label(c.to).replace(/^The /, 'the ');
  return `${label(c.from)} ${RELATION_TYPES[c.type]} ${to}`;
}

/** Contact and shared ideas run both ways, so they are drawn without an arrow. */
export const isDirected = (type: Connection['type']) =>
  type !== 'knew' && type !== 'shares_concept';

export function neighbourIds(connections: readonly Connection[], id: string): string[] {
  return connections.flatMap((c) => (c.from === id ? [c.to] : c.to === id ? [c.from] : []));
}

export const connectionsOf = (connections: readonly Connection[], id: string) =>
  connections.filter((c) => c.from === id || c.to === id);

/**
 * Filters about figures (`matching`) keep a connection when either end is a
 * matching figure, so that the relation stays visible with both ends.
 */
export function filterConnections(
  connections: readonly Connection[],
  filters: ConnectionFilters,
  label: (id: string) => string,
  matching: ReadonlySet<string> | null,
): Connection[] {
  const words = normalise(filters.query).split(/\s+/).filter(Boolean);
  return connections.filter((c) => {
    if (filters.type && c.type !== filters.type) return false;
    if (filters.basis && c.basis !== filters.basis) return false;
    if (matching && !matching.has(c.from) && !matching.has(c.to)) return false;
    const text = normalise(
      `${sentence(c, label)} ${CONNECTION_BASIS[c.basis]} ${c.description} ${c.period ?? ''}`,
    );
    return words.every((w) => text.includes(w));
  });
}

/** The nodes that the given connections join. */
export function nodesIn(nodes: readonly MapNode[], connections: readonly Connection[]) {
  const used = new Set(connections.flatMap((c) => [c.from, c.to]));
  return nodes.filter((n) => used.has(n.id));
}

export const NODE_WIDTH = 176;
export const NODE_HEIGHT = 64;
const COLUMN_STEP = NODE_WIDTH + 88;
const ROW_STEP = NODE_HEIGHT + 24;

/** Time runs left to right. Figures with no dates come last. */
export const PERIODS = [
  { label: 'Born before the year 1', before: 1 },
  { label: 'Born 1 to 1400', before: 1401 },
  { label: 'Born 1401 to 1690', before: 1691 },
  { label: 'Born 1691 to 1800', before: 1801 },
  { label: 'Born 1801 to 1850', before: 1851 },
  { label: 'Born 1851 to 1878', before: 1879 },
  { label: 'Born from 1879', before: Infinity },
] as const;
const INVENTED = 'Invented characters';

const periodOf = (year: number | null) =>
  year === null ? PERIODS.length : PERIODS.findIndex((p) => year < p.before);

export interface Layout {
  columns: Array<{ label: string; x: number }>;
  positions: Map<string, { x: number; y: number }>;
}

/**
 * One column per period that has anyone in it. Within a column, nodes are
 * ordered by the average height of their neighbours, which shortens the lines.
 */
export function layoutByTime(
  nodes: readonly MapNode[],
  connections: readonly Connection[],
): Layout {
  const groups = new Map<number, MapNode[]>();
  const ordered = [...nodes].sort((a, b) => (a.year ?? 0) - (b.year ?? 0));
  for (const node of ordered) {
    const period = periodOf(node.year);
    groups.set(period, [...(groups.get(period) ?? []), node]);
  }
  const columns = [...groups].sort(([a], [b]) => a - b);
  const tallest = Math.max(0, ...columns.map(([, list]) => list.length));

  const y = new Map<string, number>();
  const place = (list: MapNode[]) =>
    list.forEach((n, i) => y.set(n.id, (i + (tallest - list.length) / 2) * ROW_STEP));
  columns.forEach(([, list]) => place(list));
  const pull = (n: MapNode) => {
    const others = neighbourIds(connections, n.id).flatMap((id) => y.get(id) ?? []);
    return others.length ? others.reduce((sum, v) => sum + v, 0) / others.length : y.get(n.id)!;
  };
  for (let sweep = 0; sweep < 6; sweep++) {
    for (const [, list] of sweep % 2 ? [...columns].reverse() : columns) {
      const wanted = new Map(list.map((n) => [n.id, pull(n)]));
      list.sort((a, b) => wanted.get(a.id)! - wanted.get(b.id)!);
      place(list);
    }
  }

  return {
    columns: columns.map(([period], i) => ({
      label: PERIODS[period]?.label ?? INVENTED,
      x: i * COLUMN_STEP,
    })),
    positions: new Map(
      columns.flatMap(([, list], i) =>
        list.map((n) => [n.id, { x: i * COLUMN_STEP, y: y.get(n.id)! }] as const),
      ),
    ),
  };
}

/**
 * One node in the middle, neighbours born before it to the left and the rest to
 * the right, so that no line has to cross a name.
 */
export function layoutAround(nodes: readonly MapNode[], focus: string): Layout {
  const centre = nodes.find((n) => n.id === focus);
  if (!centre) return { columns: [], positions: new Map() };
  const others = nodes
    .filter((n) => n.id !== focus)
    .sort((a, b) => (a.year ?? Infinity) - (b.year ?? Infinity));
  const before = (n: MapNode) => (n.year ?? Infinity) < (centre.year ?? Infinity);
  const sides = [
    { label: 'Earlier', list: others.filter(before) },
    { label: 'In focus', list: [centre] },
    { label: centre.year === null ? 'Others' : 'Later', list: others.filter((n) => !before(n)) },
  ].filter((side) => side.list.length > 0);
  const tallest = Math.max(...sides.map((side) => side.list.length));
  const step = NODE_WIDTH + 152;
  return {
    columns: sides.map((side, i) => ({ label: side.label, x: i * step })),
    positions: new Map(
      sides.flatMap((side, i) =>
        side.list.map((n, row) => {
          const y = (row + (tallest - side.list.length) / 2) * ROW_STEP;
          return [n.id, { x: i * step, y }] as const;
        }),
      ),
    ),
  };
}
