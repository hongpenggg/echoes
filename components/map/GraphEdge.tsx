import {
  BaseEdge,
  EdgeLabelRenderer,
  getBezierPath,
  type Edge,
  type EdgeProps,
} from '@xyflow/react';

export type LinkEdge = Edge<
  { label: string; name: string; current: boolean; onSelect: () => void },
  'link'
>;

/** The relation is written on the line, and the word is the button that explains it. */
export function GraphEdge({ data, markerEnd, style, ...path }: EdgeProps<LinkEdge>) {
  const [d, x, y] = getBezierPath(path);
  if (!data) return null;
  return (
    <>
      <BaseEdge path={d} markerEnd={markerEnd} style={style} interactionWidth={0} />
      <EdgeLabelRenderer>
        <button
          type="button"
          aria-label={data.name}
          aria-current={data.current || undefined}
          onClick={data.onSelect}
          style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` }}
          className={`nodrag nopan pointer-events-auto absolute rounded-full border bg-ink px-2 py-0.5 text-xs whitespace-nowrap hover:border-beam ${
            data.current ? 'border-beam text-chalk' : 'border-line text-mist'
          }`}
        >
          {data.label}
        </button>
      </EdgeLabelRenderer>
    </>
  );
}
