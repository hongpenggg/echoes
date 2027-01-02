import { describe, expect, it } from 'vitest';
import { layoutGraph } from '../../components/map/layout.js';
import {
  filterMap,
  isStale,
  NO_FILTERS,
  relationsOf,
  speakerLabel,
} from '../../components/map/model.js';
import { buildOutline, flatten, nestingPhrase } from '../../components/map/outline.js';
import type { ArgumentEdge, ArgumentNode } from '../../domain/analysis.js';

const node = (id: string, fields: Partial<ArgumentNode> = {}): ArgumentNode => ({
  id,
  kind: 'claim',
  text: `Point ${id}`,
  speaker: 'user',
  messageIds: [],
  uncertain: false,
  ...fields,
});
const edge = (
  sourceId: string,
  targetId: string,
  kind: ArgumentEdge['kind'] = 'supports',
): ArgumentEdge => ({ id: `${sourceId}-${targetId}`, sourceId, targetId, kind });

const ids = (items: ReturnType<typeof flatten>) => items.map((i) => i.node.id);

describe('outline', () => {
  it('starts at the central claim and nests what bears on it', () => {
    const { main, separate } = buildOutline({
      nodes: [node('p'), node('t', { kind: 'thesis' }), node('a'), node('e')],
      edges: [edge('p', 't'), edge('t', 'a', 'depends_on'), edge('e', 'p', 'evidences')],
    });
    expect(separate).toEqual([]);
    const items = flatten(main);
    expect(ids(items)).toEqual(['t', 'p', 'e', 'a']);
    expect(items.map((i) => i.depth)).toEqual([0, 1, 2, 1]);
    expect(items.map(nestingPhrase)).toEqual([
      '',
      'Supports the point above',
      'Evidence for the point above',
      'The point above depends on this',
    ]);
  });

  it('shows each point once and lists a second parent on the point', () => {
    const { main } = buildOutline({
      nodes: [node('t', { kind: 'thesis' }), node('a'), node('b'), node('c')],
      edges: [edge('a', 't'), edge('b', 't'), edge('c', 'a'), edge('c', 'b', 'refutes')],
    });
    const items = flatten(main);
    expect(ids(items)).toEqual(['t', 'a', 'c', 'b']);
    expect(items[2]!.also.map((r) => [r.other.id, r.phrase])).toEqual([['b', 'challenges']]);
  });

  it('survives cycles, and keeps unlinked points apart', () => {
    const { main, separate } = buildOutline({
      nodes: [node('a'), node('b'), node('lonely'), node('t', { kind: 'thesis' })],
      edges: [edge('a', 't'), edge('t', 'a'), edge('a', 'b'), edge('b', 'a')],
    });
    expect(ids(flatten(main))).toEqual(['t', 'a', 'b']);
    expect(ids(flatten(separate))).toEqual(['lonely']);
  });

  it('handles a cycle with no central claim', () => {
    const { main, separate } = buildOutline({
      nodes: [node('a'), node('b')],
      edges: [edge('a', 'b'), edge('b', 'a')],
    });
    expect(ids(flatten([...main, ...separate]))).toEqual(['a', 'b']);
  });

  it('attaches a point the central claim points at, not only points aimed at it', () => {
    const { main, separate } = buildOutline({
      nodes: [node('t', { kind: 'thesis' }), node('o')],
      edges: [edge('t', 'o', 'refutes')],
    });
    expect(separate).toEqual([]);
    expect(nestingPhrase(flatten(main)[1]!)).toBe('Challenged by the point above');
  });
});

describe('filters, relations and staleness', () => {
  const map = {
    nodes: [node('t', { kind: 'thesis' }), node('o', { kind: 'objection', speaker: 'opponent' })],
    edges: [edge('o', 't', 'refutes')],
  };

  it('drops edges whose ends are hidden', () => {
    expect(filterMap(map, NO_FILTERS)).toEqual(map);
    const noOpponent = filterMap(map, { ...NO_FILTERS, hiddenSpeakers: new Set(['opponent']) });
    expect(noOpponent.nodes.map((n) => n.id)).toEqual(['t']);
    expect(noOpponent.edges).toEqual([]);
    const noThesis = filterMap(map, { ...NO_FILTERS, hiddenKinds: new Set(['thesis']) });
    expect(noThesis.nodes.map((n) => n.id)).toEqual(['o']);
  });

  it('words a relation from either end', () => {
    expect(relationsOf(map, 'o')[0]!.phrase).toBe('challenges');
    expect(relationsOf(map, 't')[0]!.phrase).toBe('is challenged by');
    expect(speakerLabel('analyst', 'Socrates')).toBe('Analyst’s reading');
  });

  it('is stale only when something was said after the map', () => {
    expect(isStale({ updatedAt: 10 }, [{ timestamp: 10 }])).toBe(false);
    expect(isStale({ updatedAt: 10 }, [{ timestamp: 9 }, { timestamp: 11 }])).toBe(true);
  });
});

describe('layout', () => {
  it('puts the central claim above everything, even in a cycle or when unlinked', () => {
    const positions = layoutGraph({
      nodes: [node('a'), node('b'), node('lonely'), node('t', { kind: 'thesis' })],
      edges: [edge('a', 't'), edge('t', 'b', 'refutes'), edge('b', 'a'), edge('a', 'b')],
    });
    const top = positions.get('t')!.y;
    for (const id of ['a', 'b', 'lonely']) expect(positions.get(id)!.y).toBeGreaterThan(top);
  });
});
