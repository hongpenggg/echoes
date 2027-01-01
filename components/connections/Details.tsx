import { CONNECTION_BASIS, type Connection } from '../../domain/connections.js';
import { About } from './About.js';
import { BasisLine, BasisName } from './BasisLine.js';
import { connectionsOf, sentence, type MapNode } from './model.js';
import type { Selection } from './selection.js';
import { Sources } from './Sources.js';

interface Props {
  selection: Selection;
  nodes: ReadonlyMap<string, MapNode>;
  connections: readonly Connection[];
  focus: string | undefined;
  onSelect: (selection: Selection) => void;
  onFocus: (id: string) => void;
}

const jump =
  'flex min-h-11 w-full items-center rounded-sm py-1.5 text-left text-beam underline underline-offset-4';

export function Details({ selection, nodes, connections, focus, onSelect, onFocus }: Props) {
  const label = (id: string) => nodes.get(id)?.label ?? id;

  if (selection.type === 'edge') {
    const c = connections.find((x) => x.id === selection.id);
    if (!c) return null;
    return (
      <div className="space-y-4 text-sm">
        <p className="text-base font-medium">{sentence(c, label)}</p>
        <p className="text-mist">
          <BasisName basis={c.basis} />
          {c.period && <span className="block">{c.period}</span>}
        </p>
        <p>{c.description}</p>
        <div>
          <h3 className="font-medium">Sources</h3>
          <Sources ids={c.sourceIds} />
        </div>
        <div className="border-t border-line pt-2">
          {[c.from, c.to].map((id) => (
            <button
              key={id}
              type="button"
              className={jump}
              onClick={() => onSelect({ type: 'node', id })}
            >
              About {label(id)}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const node = nodes.get(selection.id);
  if (!node) return null;
  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <p className="text-base font-medium">{node.label}</p>
        <About node={node} onFocus={focus === node.id ? undefined : () => onFocus(node.id)} />
      </div>
      <section>
        <h3 className="text-sm font-medium">Connections</h3>
        <ul className="divide-y divide-line">
          {connectionsOf(connections, node.id).map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onSelect({ type: 'edge', id: c.id })}
                className="flex min-h-11 w-full items-center gap-3 rounded-sm py-2 text-left text-sm hover:text-beam"
              >
                <BasisLine basis={c.basis} />
                <span>
                  {sentence(c, label)}
                  <span className="sr-only">, {CONNECTION_BASIS[c.basis]}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
