import { useCallback, useEffect, useMemo, useRef } from 'react';
import {
  MarkerType,
  ReactFlow,
  ReactFlowProvider,
  useNodesState,
  useReactFlow,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import '../map/graph.css';
import { Maximize, Minus, Plus, RotateCcw } from 'lucide-react';
import { RELATION_TYPES, type Connection } from '../../domain/connections.js';
import { useMediaQuery } from '../map/useMediaQuery.js';
import { Button, IconButton } from '../ui/index.js';
import { DASHES } from './dashes.js';
import { GraphEdge, type LinkEdge } from './GraphEdge.js';
import { GraphNode, PeriodHeading, type PeriodNode, type PersonNode } from './GraphNode.js';
import {
  isDirected,
  layoutAround,
  layoutByTime,
  NODE_HEIGHT,
  NODE_WIDTH,
  sentence,
  type MapNode,
} from './model.js';
import type { Selection } from './selection.js';

const nodeTypes = { person: GraphNode, period: PeriodHeading };
const edgeTypes = { link: GraphEdge };
/** Below this the names are too small to read, so a wide map starts at its left edge. */
const READABLE = 0.72;

export interface GraphProps {
  nodes: readonly MapNode[];
  connections: readonly Connection[];
  /** In focus mode there are few enough lines to name them all. */
  focus: string | undefined;
  selection: Selection | undefined;
  onSelect: (selection: Selection) => void;
}

function Canvas({ nodes: shown, connections, focus, selection, onSelect }: GraphProps) {
  const flow = useReactFlow<PersonNode | PeriodNode, LinkEdge>();
  const frame = useRef<HTMLDivElement>(null);
  const still = useMediaQuery('(prefers-reduced-motion: reduce)');
  const duration = still ? 0 : 200;
  const layout = useMemo(
    () => (focus ? layoutAround(shown, focus) : layoutByTime(shown, connections)),
    [shown, connections, focus],
  );
  const top = useMemo(
    () => Math.min(0, ...[...layout.positions.values()].map((p) => p.y)) - 44,
    [layout],
  );

  const placed = useCallback(
    (): Array<PersonNode | PeriodNode> => [
      ...layout.columns.map<PeriodNode>((c) => ({
        id: `period-${c.label}`,
        type: 'period',
        position: { x: c.x, y: top },
        width: NODE_WIDTH,
        height: 24,
        draggable: false,
        data: { label: c.label },
      })),
      ...shown.map<PersonNode>((node) => ({
        id: node.id,
        type: 'person',
        position: layout.positions.get(node.id)!,
        width: NODE_WIDTH,
        height: NODE_HEIGHT,
        data: { node, current: false, dimmed: false, onSelect: () => {} },
      })),
    ],
    [layout, shown, top],
  );
  const [nodes, setNodes, onNodesChange] = useNodesState<PersonNode | PeriodNode>(placed());
  useEffect(() => setNodes(placed()), [placed, setNodes]);

  const picked = connections.filter((c) =>
    selection?.type === 'edge'
      ? c.id === selection.id
      : c.from === selection?.id || c.to === selection?.id,
  );
  const near = new Set(picked.flatMap((c) => [c.from, c.to]));
  const highlighting = picked.length > 0;

  const drawn = nodes.map((n) =>
    n.type === 'person'
      ? {
          ...n,
          data: {
            ...n.data,
            current: selection?.type === 'node' && selection.id === n.id,
            dimmed: highlighting && !near.has(n.id),
            onSelect: () => onSelect({ type: 'node', id: n.id }),
          },
        }
      : n,
  );

  const label = new Map(shown.map((n) => [n.id, n.label]));
  const x = new Map(nodes.map((n) => [n.id, n.position.x]));
  const edges: LinkEdge[] = connections.map((c) => {
    const from = x.get(c.from) ?? 0;
    const to = x.get(c.to) ?? 0;
    const current = picked.includes(c);
    const color = current ? 'var(--color-beam)' : 'var(--color-edge)';
    return {
      id: c.id,
      type: 'link',
      source: c.from,
      target: c.to,
      // Lines within one column bow out to the right of it.
      sourceHandle: `source-${to < from ? 'left' : 'right'}`,
      targetHandle: `target-${to > from ? 'left' : 'right'}`,
      zIndex: current ? 1 : 0,
      markerEnd: isDirected(c.type)
        ? { type: MarkerType.ArrowClosed, color, width: 18, height: 18 }
        : undefined,
      style: {
        stroke: color,
        strokeWidth: current ? 2.5 : 1.5,
        strokeDasharray: DASHES[c.basis],
        opacity: highlighting ? (current ? 1 : 0.25) : focus ? 1 : 0.75,
      },
      data: {
        label: RELATION_TYPES[c.type],
        name: sentence(c, (id) => label.get(id) ?? id),
        labelled: focus !== undefined || current,
        current: selection?.type === 'edge' && current,
        onSelect: () => onSelect({ type: 'edge', id: c.id }),
      },
    };
  });

  const showStart = useCallback(() => {
    const el = frame.current;
    if (!el || layout.positions.size === 0) return;
    const all = [...layout.positions.values()];
    const width = Math.max(...all.map((p) => p.x)) + NODE_WIDTH;
    const height = Math.max(...all.map((p) => p.y)) + NODE_HEIGHT - top;
    const fits = Math.min(el.clientWidth / (width + 48), el.clientHeight / (height + 48), 1);
    const zoom = Math.max(fits, READABLE);
    // When it does not all fit, start at the earliest, or in focus mode at the node in question.
    const centre = focus ? layout.positions.get(focus) : undefined;
    const left =
      width * zoom + 48 <= el.clientWidth
        ? (el.clientWidth - width * zoom) / 2
        : centre
          ? el.clientWidth / 2 - (centre.x + NODE_WIDTH / 2) * zoom
          : 24;
    void flow.setViewport({ x: left, y: 24 - top * zoom, zoom });
  }, [flow, layout, top, focus]);

  useEffect(showStart, [showStart]);
  // The detail pane takes width from the map when it opens.
  useEffect(() => {
    const el = frame.current;
    if (!el || !window.ResizeObserver) return;
    const observer = new ResizeObserver(showStart);
    observer.observe(el);
    return () => observer.disconnect();
  }, [showStart]);

  return (
    <div className="argument-graph">
      <div role="toolbar" aria-label="Map view" className="mb-2 flex flex-wrap items-center gap-1">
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
          onClick={() => void flow.fitView({ duration, padding: 0.03 })}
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
          Earlier on the left. Drag to move, and select a name or a line.
        </p>
      </div>
      <div
        ref={frame}
        className={`${focus ? 'h-[52dvh]' : 'h-[70dvh]'} min-h-96 overflow-hidden rounded-md border border-line`}
      >
        <ReactFlow
          aria-label="Map of connections. The list view holds the same information."
          nodes={drawn}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgeClick={(_, edge) => onSelect({ type: 'edge', id: edge.id })}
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

export default function GraphView(props: GraphProps) {
  return (
    <ReactFlowProvider>
      <Canvas {...props} />
    </ReactFlowProvider>
  );
}
