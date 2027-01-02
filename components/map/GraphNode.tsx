import { Handle, Position, useReactFlow, type Node, type NodeProps } from '@xyflow/react';
import { NODE_KIND_LABELS, type ArgumentNode } from '../../domain/analysis.js';
import { KindMark } from './KindMark.js';
import { speakerLabel, STATUS_LABELS, UNCERTAIN_LABEL } from './model.js';

export type PointNode = Node<
  { point: ArgumentNode; thinker: string; current: boolean; onSelect: () => void },
  'point'
>;

const SIDES = [Position.Top, Position.Bottom];

export function GraphNode({ data, width, height }: NodeProps<PointNode>) {
  const { point, thinker, current, onSelect } = data;
  const flow = useReactFlow();
  const thesis = point.kind === 'thesis';
  const notes = [point.status && STATUS_LABELS[point.status], point.uncertain && UNCERTAIN_LABEL]
    .filter(Boolean)
    .join(', ');
  return (
    <>
      {SIDES.flatMap((side) =>
        (['source', 'target'] as const).map((type) => (
          <Handle
            key={`${type}-${side}`}
            id={`${type}-${side}`}
            type={type}
            position={side}
            isConnectable={false}
          />
        )),
      )}
      <button
        type="button"
        aria-current={current || undefined}
        onClick={onSelect}
        onFocus={(e) => {
          // Brings a point reached by keyboard into view.
          if (!e.currentTarget.matches(':focus-visible')) return;
          const at = flow.getNode(point.id)?.position;
          if (!at) return;
          void flow.setCenter(at.x + (width ?? 0) / 2, at.y + (height ?? 0) / 2, {
            zoom: flow.getZoom(),
          });
        }}
        className={`point flex h-full w-full flex-col gap-1 rounded-md border px-3 py-2 text-left ${
          thesis ? 'border-2 border-beam bg-rise' : 'border-edge bg-slate'
        } ${point.speaker === 'analyst' ? 'border-dashed bg-ink!' : ''} ${
          point.speaker === 'user' && !thesis ? 'border-l-4 border-l-signal' : ''
        } ${current ? 'outline-2 outline-offset-2 outline-chalk' : ''}`}
      >
        <span className="flex items-center gap-1.5 text-xs font-medium">
          <KindMark kind={point.kind} />
          {NODE_KIND_LABELS[point.kind]}
        </span>
        <span
          className={`line-clamp-4 ${thesis ? 'text-base leading-6' : 'text-sm leading-[21px]'} ${
            point.speaker === 'analyst' ? 'text-mist' : ''
          }`}
        >
          {point.text}
        </span>
        <span className="mt-auto line-clamp-2 text-xs text-mist">
          <span className={point.speaker === 'user' ? 'text-beam' : ''}>
            {speakerLabel(point.speaker, thinker)}
          </span>
          {notes && `, ${notes.toLowerCase()}`}
        </span>
      </button>
    </>
  );
}
