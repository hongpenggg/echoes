import { Handle, Position, useReactFlow, type Node, type NodeProps } from '@xyflow/react';
import { isFictional, kindText, NODE_HEIGHT, NODE_WIDTH, type MapNode } from './model.js';

export type PersonNode = Node<
  { node: MapNode; current: boolean; dimmed: boolean; onSelect: () => void },
  'person'
>;
export type PeriodNode = Node<{ label: string }, 'period'>;

const SIDES = [Position.Left, Position.Right];

/** Shape and words both say what kind of thing this is. */
function shape(node: MapNode): string {
  if (isFictional(node)) return 'rounded-full border-2 border-dashed border-edge px-5';
  if (node.type === 'tradition') return 'rounded-md border-4 border-double border-edge px-3';
  if (node.type === 'work') return 'rounded-none border border-l-8 border-edge px-3';
  return 'rounded-full border border-edge px-5';
}

export function GraphNode({ id, data }: NodeProps<PersonNode>) {
  const { node, current, dimmed, onSelect } = data;
  const flow = useReactFlow();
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
          // Brings a node reached by keyboard into view.
          if (!e.currentTarget.matches(':focus-visible')) return;
          const at = flow.getNode(id)?.position;
          if (!at) return;
          void flow.setCenter(at.x + NODE_WIDTH / 2, at.y + NODE_HEIGHT / 2, {
            zoom: flow.getZoom(),
          });
        }}
        className={`point flex h-full w-full flex-col items-center justify-center text-center ${shape(node)} ${
          current ? 'bg-rise outline-2 outline-offset-2 outline-chalk' : 'bg-slate'
        } ${dimmed ? 'text-mist' : ''}`}
      >
        <span className="line-clamp-2 text-sm leading-5 font-medium">{node.label}</span>
        <span
          className={`text-xs ${node.thinker && !isFictional(node) ? 'text-gilt' : 'text-mist'}`}
        >
          {kindText(node)}
        </span>
      </button>
    </>
  );
}

export function PeriodHeading({ data }: NodeProps<PeriodNode>) {
  return <p className="w-44 text-center text-sm text-mist">{data.label}</p>;
}
