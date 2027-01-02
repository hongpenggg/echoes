import { ChevronDown } from 'lucide-react';
import { CONNECTION_BASIS, type Connection } from '../../domain/connections.js';
import { ProfileLink, textLink } from './About.js';
import { BasisLine } from './BasisLine.js';
import { sentence, type MapNode } from './model.js';
import { Sources } from './Sources.js';

interface Props {
  connections: readonly Connection[];
  nodes: ReadonlyMap<string, MapNode>;
  onFocus: (id: string) => void;
  focus: string | undefined;
}

/** Everything the map shows, as text, grouped by how firmly each link is known. */
export function ConnectionList({ connections, nodes, onFocus, focus }: Props) {
  const year = (c: Connection) => nodes.get(c.from)?.year ?? Infinity;
  const label = (id: string) => nodes.get(id)?.label ?? id;
  return (
    <div className="max-w-3xl space-y-10">
      {(Object.keys(CONNECTION_BASIS) as Connection['basis'][]).map((basis) => {
        const group = connections
          .filter((c) => c.basis === basis)
          .sort((a, b) => year(a) - year(b));
        if (group.length === 0) return null;
        return (
          <section key={basis} aria-labelledby={`basis-${basis}`}>
            <h2 id={`basis-${basis}`} className="mb-2 flex items-center gap-3 text-lg font-medium">
              <BasisLine basis={basis} />
              {CONNECTION_BASIS[basis]}
            </h2>
            <ul className="divide-y divide-line border-y border-line">
              {group.map((c) => (
                <li key={c.id}>
                  <details className="group">
                    <summary className="flex min-h-12 list-none items-center justify-between gap-4 py-3 hover:text-beam [&::-webkit-details-marker]:hidden">
                      <span>{sentence(c, label)}</span>
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className="shrink-0 text-mist group-open:rotate-180"
                      />
                    </summary>
                    <div className="space-y-2 pb-4">
                      <p className="measure text-mist">{c.description}</p>
                      {c.period && <p className="text-sm text-mist">{c.period}</p>}
                      <Sources ids={c.sourceIds} />
                      <ul className="flex flex-wrap gap-x-6 text-sm">
                        {[c.from, c.to].map((id) => {
                          const node = nodes.get(id);
                          if (!node) return null;
                          return (
                            <li key={id} className="flex flex-wrap gap-x-6">
                              {id !== focus && (
                                <button
                                  type="button"
                                  className={textLink}
                                  onClick={() => onFocus(id)}
                                >
                                  Focus on {node.label}
                                </button>
                              )}
                              <ProfileLink node={node} />
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
