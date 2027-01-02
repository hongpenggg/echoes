/**
 * Turns the graph into a nested list. Every point appears once; relations the
 * nesting cannot show (a second parent, a cycle) are listed on the point itself.
 */
import type { ArgumentEdge, ArgumentNode } from '../../domain/analysis.js';
import { relationsOf, type Graph, type Relation } from './model.js';

export interface OutlineItem {
  node: ArgumentNode;
  depth: number;
  /** The relation that places this point under the one above. */
  via?: ArgumentEdge;
  also: Relation[];
  children: OutlineItem[];
}

export interface Outline {
  /** Begins with the central claim, when there is one. */
  main: OutlineItem[];
  /** Points with no path to the first of `main`. */
  separate: OutlineItem[];
}

/** "A depends on B" puts B under A. Every other relation puts its source under its target. */
export function parentAndChild(e: ArgumentEdge): { parent: string; child: string } {
  return e.kind === 'depends_on'
    ? { parent: e.sourceId, child: e.targetId }
    : { parent: e.targetId, child: e.sourceId };
}

export function buildOutline(map: Graph): Outline {
  const items = new Map<string, OutlineItem>();
  const used = new Set<string>();
  const links = map.edges.map((edge) => ({ edge, ...parentAndChild(edge) }));

  const place = (node: ArgumentNode, above?: OutlineItem, via?: ArgumentEdge) => {
    const item: OutlineItem = {
      node,
      depth: above ? above.depth + 1 : 0,
      via,
      also: [],
      children: [],
    };
    items.set(node.id, item);
    above?.children.push(item);
    if (via) used.add(via.id);
    return item;
  };
  const byId = new Map(map.nodes.map((n) => [n.id, n]));

  /** Breadth first keeps the tree as shallow as the argument allows. */
  const grow = (root: ArgumentNode) => {
    const queue = [place(root)];
    for (let i = 0; i < queue.length; i++) {
      const above = queue[i]!;
      for (const l of links) {
        const node = byId.get(l.child);
        if (l.parent === above.node.id && node && !items.has(node.id)) {
          queue.push(place(node, above, l.edge));
        }
      }
      if (i < queue.length - 1) continue;
      // Nothing left below: attach a point that is linked the other way round.
      for (const l of links) {
        const parent = items.get(l.child);
        const node = byId.get(l.parent);
        if (parent && node && !items.has(node.id)) {
          queue.push(place(node, parent, l.edge));
          break;
        }
      }
    }
    return items.get(root.id)!;
  };

  const hasParent = (id: string) => links.some((l) => l.child === id && l.parent !== id);
  const roots: OutlineItem[] = [];
  const candidates = [
    ...map.nodes.filter((n) => n.kind === 'thesis'),
    ...map.nodes.filter((n) => !hasParent(n.id)),
    ...map.nodes,
  ];
  for (const node of candidates) if (!items.has(node.id)) roots.push(grow(node));

  for (const item of items.values()) {
    item.also = relationsOf(map, item.node.id).filter(
      // Listed once, on the point the relation starts from.
      (r) => !used.has(r.edge.id) && r.edge.sourceId === item.node.id,
    );
  }
  return { main: roots.slice(0, 1), separate: roots.slice(1) };
}

/** Depth first, in the order the outline reads. */
export function flatten(items: readonly OutlineItem[]): OutlineItem[] {
  return items.flatMap((i) => [i, ...flatten(i.children)]);
}

/** How the relation that nests a point reads, seen from that point. */
export function nestingPhrase(item: Pick<OutlineItem, 'node' | 'via'>): string {
  const { via, node } = item;
  if (!via) return '';
  const fromHere = via.sourceId === node.id;
  const phrases = {
    supports: ['Supports the point above', 'Supported by the point above'],
    refutes: ['Challenges the point above', 'Challenged by the point above'],
    depends_on: ['Depends on the point above', 'The point above depends on this'],
    qualifies: ['Qualifies the point above', 'Qualified by the point above'],
    evidences: ['Evidence for the point above', 'The point above is evidence for this'],
    responds_to: ['Responds to the point above', 'The point above responds to this'],
  } as const;
  return phrases[via.kind][fromHere ? 0 : 1];
}
