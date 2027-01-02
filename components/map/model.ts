/** Pure rules of the argument map: wording, filtering, relations and staleness. */
import {
  NODE_KINDS,
  RELATION_LABELS,
  type ArgumentEdge,
  type ArgumentMap,
  type ArgumentNode,
  type ArgumentNodeKind,
  type ArgumentRelationKind,
} from '../../domain/analysis.js';
import type { DebateMessage } from '../../domain/session.js';

export type Speaker = ArgumentNode['speaker'];
export const SPEAKERS: readonly Speaker[] = ['user', 'opponent', 'analyst'];

export function speakerLabel(speaker: Speaker, thinker: string): string {
  if (speaker === 'user') return 'You';
  return speaker === 'opponent' ? thinker : 'Analyst’s reading';
}

export const STATUS_LABELS: Record<NonNullable<ArgumentNode['status']>, string> = {
  supported: 'Supported',
  contested: 'Disputed',
  unresolved: 'Unresolved',
  revised: 'Revised',
};
export const UNCERTAIN_LABEL = 'Uncertain reading';

export interface Filters {
  hiddenKinds: ReadonlySet<ArgumentNodeKind>;
  hiddenSpeakers: ReadonlySet<Speaker>;
}
export const NO_FILTERS: Filters = { hiddenKinds: new Set(), hiddenSpeakers: new Set() };

export interface Graph {
  nodes: ArgumentNode[];
  edges: ArgumentEdge[];
}

/** An edge stays only while both of the points it joins are shown. */
export function filterMap(map: Graph, filters: Filters): Graph {
  const nodes = map.nodes.filter(
    (n) => !filters.hiddenKinds.has(n.kind) && !filters.hiddenSpeakers.has(n.speaker),
  );
  const ids = new Set(nodes.map((n) => n.id));
  return {
    nodes,
    edges: map.edges.filter((e) => ids.has(e.sourceId) && ids.has(e.targetId)),
  };
}

export const kindsIn = (map: Graph) =>
  NODE_KINDS.filter((k) => map.nodes.some((n) => n.kind === k));
export const speakersIn = (map: Graph) =>
  SPEAKERS.filter((s) => map.nodes.some((n) => n.speaker === s));

/** How a relation reads from the point at its far end. */
const INVERSE: Record<ArgumentRelationKind, string> = {
  supports: 'is supported by',
  refutes: 'is challenged by',
  depends_on: 'is relied on by',
  qualifies: 'is qualified by',
  evidences: 'has evidence from',
  responds_to: 'gets a response from',
};

export interface Relation {
  edge: ArgumentEdge;
  other: ArgumentNode;
  /** Read as "This point <phrase> <other>". */
  phrase: string;
}

export function relationsOf(map: Graph, id: string): Relation[] {
  const byId = new Map(map.nodes.map((n) => [n.id, n]));
  return map.edges.flatMap((edge) => {
    const outgoing = edge.sourceId === id;
    if (!outgoing && edge.targetId !== id) return [];
    const other = byId.get(outgoing ? edge.targetId : edge.sourceId);
    if (!other) return [];
    const phrase = outgoing ? RELATION_LABELS[edge.kind] : INVERSE[edge.kind];
    return [{ edge, other, phrase }];
  });
}

/** True when something has been said since the map was made. */
export function isStale(
  map: Pick<ArgumentMap, 'updatedAt'>,
  messages: readonly Pick<DebateMessage, 'timestamp'>[],
): boolean {
  return messages.some((m) => m.timestamp > map.updatedAt);
}
