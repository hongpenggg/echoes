import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  type Edge,
  type EdgeProps,
} from '@xyflow/react';

export type LinkEdge = Edge<
  { label: string; name: string; labelled: boolean; current: boolean; onSelect: () => void },
  'link'
>;

export function GraphEdge({ data, markerEnd, style, ...path }: EdgeProps<LinkEdge>) {
  // Two nodes in one column are joined by a loop that stands clear of the column.
  const { sourceX: sx, sourceY: sy, targetX: tx, targetY: ty } = path;
  const [d, x, y] =
    path.sourcePosition === path.targetPosition
      ? [`M${sx},${sy} C${sx + 56},${sy} ${tx + 56},${ty} ${tx},${ty}`, sx + 42, (sy + ty) / 2]
      : getBezierPath({ ...path, curvature: 0.35 });
  if (!data) return null;
  return (
    <>
      <BaseEdge path={d} markerEnd={markerEnd} style={style} interactionWidth={18} />
      {data.labelled && (
        <EdgeLabelRenderer>
          <button
            type="button"
            aria-label={data.name}
            aria-current={data.current || undefined}
            onClick={data.onSelect}
            style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` }}
            className={`nodrag nopan pointer-events-auto absolute z-10 rounded-full border bg-ink px-2 py-0.5 text-xs whitespace-nowrap hover:border-beam ${
              data.current ? 'border-beam text-chalk' : 'border-line text-mist'
            }`}
          >
            {data.label}
          </button>
        </EdgeLabelRenderer>
      )}
    </>
  );
}
