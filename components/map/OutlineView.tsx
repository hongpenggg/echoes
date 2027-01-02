import { RELATION_LABELS } from '../../domain/analysis.js';
import { NodeMeta } from './NodeMeta.js';
import { nestingPhrase, type Outline, type OutlineItem } from './outline.js';
import type { Selection } from './selection.js';

interface Shared {
  thinker: string;
  selection: Selection | undefined;
  onSelect: (selection: Selection) => void;
}

function Item({ item, ...shared }: Shared & { item: OutlineItem }) {
  const { node } = item;
  const { selection, onSelect, thinker } = shared;
  const current = selection?.type === 'node' && selection.id === node.id;
  return (
    <li>
      {item.via && <p className="mb-1 text-xs text-mist">{nestingPhrase(item)}</p>}
      <button
        type="button"
        id={`outline-${node.id}`}
        aria-current={current || undefined}
        onClick={() => onSelect({ type: 'node', id: node.id })}
        className={`block w-full rounded-md border px-3 py-2.5 text-left transition-colors hover:bg-rise ${
          current ? 'border-beam bg-rise' : 'border-transparent'
        }`}
      >
        <NodeMeta node={node} thinker={thinker} />
        <span
          className={`mt-1 block ${node.kind === 'thesis' ? 'text-lg' : ''} ${
            node.speaker === 'analyst' ? 'text-mist' : ''
          }`}
        >
          {node.text}
        </span>
      </button>
      {item.also.length > 0 && (
        <ul className="mt-1 space-y-1 pl-3">
          {item.also.map((r) => (
            <li key={r.edge.id}>
              <button
                type="button"
                onClick={() => onSelect({ type: 'node', id: r.other.id })}
                className="min-h-11 rounded-sm text-left text-sm text-beam underline underline-offset-4 sm:min-h-8"
              >
                Also {RELATION_LABELS[r.edge.kind]}: {r.other.text}
              </button>
            </li>
          ))}
        </ul>
      )}
      {item.children.length > 0 && <List items={item.children} {...shared} nested />}
    </li>
  );
}

function List({ items, nested, ...shared }: Shared & { items: OutlineItem[]; nested?: boolean }) {
  return (
    <ul
      className={nested ? 'mt-3 space-y-4 border-l border-line pl-3 sm:pl-6' : 'measure space-y-4'}
    >
      {items.map((item) => (
        <Item key={item.node.id} item={item} {...shared} />
      ))}
    </ul>
  );
}

export function OutlineView({ outline, ...shared }: Shared & { outline: Outline }) {
  return (
    <div className="space-y-8">
      <List items={outline.main} {...shared} />
      {outline.separate.length > 0 && (
        <section aria-labelledby="separate-points" className="border-t border-line pt-6">
          <h2 id="separate-points" className="mb-4 font-medium">
            Not linked to the points above
          </h2>
          <List items={outline.separate} {...shared} />
        </section>
      )}
    </div>
  );
}
