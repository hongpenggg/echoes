/** Places the graph top down with the central claim at the top. */
import { Graph as DagreGraph, layout } from '@dagrejs/dagre';
import type { ArgumentNode } from '../../domain/analysis.js';
import type { Graph } from './model.js';
import { buildOutline, flatten } from './outline.js';

export const NODE_WIDTH = 232;
const CHARS_PER_LINE = 24;
const LINE = 21;

/** Matches the node styling closely enough that neighbours never collide. */
export function nodeHeight({ kind, text, status, uncertain }: ArgumentNode): number {
  const thesis = kind === 'thesis';
  const perLine = thesis ? CHARS_PER_LINE - 3 : CHARS_PER_LINE;
  const lines = Math.min(4, Math.ceil(text.length / perLine));
  // The speaker line wraps once when it also has to say how sure and how disputed.
  const standing = status || uncertain ? LINE : 0;
  return 68 + standing + lines * (thesis ? LINE + 3 : LINE);
}

export type Positions = Map<string, { x: number; y: number; width: number; height: number }>;

export function layoutGraph(map: Graph): Positions {
  const g = new DagreGraph();
  g.setGraph({ rankdir: 'TB', nodesep: 28, ranksep: 88, marginx: 16, marginy: 16 });
  g.setDefaultEdgeLabel(() => ({}));

  const outline = buildOutline(map);
  const items = flatten([...outline.main, ...outline.separate]);
  const depth = new Map(items.map((i) => [i.node.id, i.depth]));
  for (const { node } of items) {
    g.setNode(node.id, {
      width: NODE_WIDTH,
      height: nodeHeight(node),
    });
  }
  // Layout edges only ever run downwards, so cycles cannot lift anything above the root.
  for (const e of map.edges) {
    const a = depth.get(e.sourceId);
    const b = depth.get(e.targetId);
    if (a === undefined || b === undefined || a === b) continue;
    if (a < b) g.setEdge(e.sourceId, e.targetId);
    else g.setEdge(e.targetId, e.sourceId);
  }
  // Keeps unlinked groups from sitting level with the central claim.
  const root = outline.main[0]?.node.id;
  if (root) for (const other of outline.separate) g.setEdge(root, other.node.id);

  layout(g);
  return new Map(
    items.map(({ node }) => {
      const { x = 0, y = 0, width, height } = g.node(node.id);
      return [node.id, { x: x - width / 2, y: y - height / 2, width, height }];
    }),
  );
}
