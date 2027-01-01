import { useCallback, useEffect, useMemo, useRef } from 'react';
import {
  MarkerType,
  ReactFlow,
  ReactFlowProvider,
  useNodesState,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import './graph.css';
import { Maximize, Minus, Plus, RotateCcw } from 'lucide-react';
import { RELATION_LABELS } from '../../domain/analysis.js';
import { Button, IconButton } from '../ui/index.js';
import { GraphEdge, type LinkEdge } from './GraphEdge.js';
import { GraphNode, type PointNode } from './GraphNode.js';
import { layoutGraph } from './layout.js';
import type { Graph } from './model.js';
import type { Selection } from './selection.js';
import { useMediaQuery } from './useMediaQuery.js';

const nodeTypes = { point: GraphNode };
const edgeTypes = { link: GraphEdge };
/** Below this the text of a point cannot be read, so a large map starts by showing its top. */
const READABLE = 0.7;

interface Props {
  map: Graph;
  thinker: string;
  selection: Selection | undefined;
  onSelect: (selection: Selection) => void;
}

function Canvas({ map, thinker, selection, onSelect }: Props) {
  const flow = useReactFlow<PointNode, LinkEdge>();
  const frame = useRef<HTMLDivElement>(null);
  const still = useMediaQuery('(prefers-reduced-motion: reduce)');
  const duration = still ? 0 : 200;
  const positions = useMemo(() => layoutGraph(map), [map]);

  const placed = useCallback(
    (): PointNode[] =>
      map.nodes.map((point) => {
        const { x, y, width, height } = positions.get(point.id)!;
        return {
          id: point.id,
          type: 'point',
          position: { x, y },
          width,
          height,
          data: { point, thinker, current: false, onSelect: () => {} },
        };
      }),
    [map, positions, thinker],
  );
  const [nodes, setNodes, onNodesChange] = useNodesState<PointNode>(placed());
  useEffect(() => setNodes(placed()), [placed, setNodes]);

  const shownNodes = nodes.map((n) => ({
    ...n,
    data: {
      ...n.data,
      current: selection?.type === 'node' && selection.id === n.id,
      onSelect: () => onSelect({ type: 'node', id: n.id }),
    },
  }));

  const text = new Map(map.nodes.map((n) => [n.id, n.text]));
  const y = new Map(nodes.map((n) => [n.id, n.position.y]));
  const edges: LinkEdge[] = map.edges.map((e) => {
    const down = y.get(e.sourceId)! < y.get(e.targetId)!;
    const level = y.get(e.sourceId) === y.get(e.targetId);
    const current = selection?.type === 'edge' && selection.id === e.id;
    const color = current ? 'var(--color-beam)' : 'var(--color-edge)';
    return {
      id: e.id,
      type: 'link',
      source: e.sourceId,
      target: e.targetId,
      sourceHandle: `source-${down || level ? 'bottom' : 'top'}`,
      targetHandle: `target-${down && !level ? 'top' : 'bottom'}`,
      markerEnd: { type: MarkerType.ArrowClosed, color, width: 18, height: 18 },
      style: { stroke: color, strokeDasharray: e.kind === 'refutes' ? '6 4' : undefined },
      data: {
        label: RELATION_LABELS[e.kind],
        name: `${text.get(e.sourceId)} ${RELATION_LABELS[e.kind]} ${text.get(e.targetId)}`,
        current,
        onSelect: () => onSelect({ type: 'edge', id: e.id }),
      },
    };
  });

  const showStart = useCallback(() => {
    const el = frame.current;
    if (!el || positions.size === 0) return;
    const all = [...positions.values()];
    const left = Math.min(...all.map((p) => p.x));
    const right = Math.max(...all.map((p) => p.x + p.width));
    const top = Math.min(...all.map((p) => p.y));
    const bottom = Math.max(...all.map((p) => p.y + p.height));
    const fits = Math.min(
      el.clientWidth / (right - left + 64),
      el.clientHeight / (bottom - top + 64),
      1,
    );
    const zoom = Math.max(fits, READABLE);
    const root = all.reduce((a, b) => (b.y < a.y ? b : a));
    const centre = fits < READABLE ? root.x + root.width / 2 : (left + right) / 2;
    void flow.setViewport({ x: el.clientWidth / 2 - centre * zoom, y: 32 - top * zoom, zoom });
  }, [flow, positions]);

  // Again whenever the filters change what is drawn.
  useEffect(showStart, [showStart]);

  return (
    <div className="argument-graph">
      <div
        role="toolbar"
        aria-label="Map view"
        className="mb-2 flex flex-wrap items-center gap-x-1 gap-y-1"
      >
        <IconButton label="Zoom in" onClick={() => void flow.zoomIn({ duration })}>
          <Plus size={20} />
        </IconButton>
        <IconButton label="Zoom out" onClick={() => void flow.zoomOut({ duration })}>
          <Minus size={20} />
        </IconButton>
        <Button
          variant="quiet"
          size="sm"
          icon={<Maximize size={16} aria-hidden="true" />}
          onClick={() => void flow.fitView({ duration, padding: 0.05 })}
        >
          Fit all
        </Button>
        <Button
          variant="quiet"
          size="sm"
          icon={<RotateCcw size={16} aria-hidden="true" />}
          onClick={() => {
            setNodes(placed());
            showStart();
          }}
        >
          Reset
        </Button>
        <p className="ml-auto hidden text-xs text-mist sm:block">
          Drag to move around. Select a point or a link for detail.
        </p>
      </div>
      <div ref={frame} className="h-[70dvh] min-h-96 overflow-hidden rounded-md border border-line">
        <ReactFlow
          aria-label="Argument map. The outline view holds the same information as a list."
          nodes={shownNodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onInit={showStart}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          minZoom={0.15}
          maxZoom={1.75}
          nodesFocusable={false}
          edgesFocusable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          deleteKeyCode={null}
          zoomOnScroll={false}
          preventScrolling={false}
        />
      </div>
    </div>
  );
}

export default function GraphView(props: Props) {
  return (
    <ReactFlowProvider>
      <Canvas {...props} />
    </ReactFlowProvider>
  );
}
