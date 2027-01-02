import { Link } from 'react-router';
import { getSource } from '../../content/sources/index.js';
import { RELATION_LABELS, type ArgumentNode } from '../../domain/analysis.js';
import type { DebateMessage } from '../../domain/session.js';
import { relationsOf, speakerLabel, type Graph } from './model.js';
import { NodeMeta } from './NodeMeta.js';
import type { Selection } from './selection.js';

interface Props {
  map: Graph;
  selection: Selection;
  thinker: string;
  sessionId: string;
  messages: readonly DebateMessage[];
  /** Ids the filters currently leave on screen. */
  visible: ReadonlySet<string>;
  onSelect: (selection: Selection) => void;
}

const jump =
  'block min-h-11 w-full rounded-sm py-1.5 text-left text-beam underline underline-offset-4';

export function Details(props: Props) {
  const { map, selection } = props;
  if (selection.type === 'edge') {
    const edge = map.edges.find((e) => e.id === selection.id);
    const from = map.nodes.find((n) => n.id === edge?.sourceId);
    const to = map.nodes.find((n) => n.id === edge?.targetId);
    if (!edge || !from || !to) return null;
    const end = (n: ArgumentNode) => (
      <button type="button" className={jump} onClick={() => props.onSelect(nodeAt(n))}>
        {n.text}
      </button>
    );
    return (
      <div className="text-sm">
        {end(from)}
        <p className="font-medium">{RELATION_LABELS[edge.kind]}</p>
        {end(to)}
        <p className="mt-3 text-mist">
          {edge.explanation ?? 'The analyst gave no explanation for this link.'}
        </p>
      </div>
    );
  }
  const node = map.nodes.find((n) => n.id === selection.id);
  return node ? <NodeDetails node={node} {...props} /> : null;
}

const nodeAt = (n: ArgumentNode): Selection => ({ type: 'node', id: n.id });

function NodeDetails({ node, ...props }: Props & { node: ArgumentNode }) {
  const relations = relationsOf(props.map, node.id);
  const sources = (node.sourceIds ?? []).flatMap((id) => getSource(id) ?? []);
  const from = props.messages.filter((m) => node.messageIds.includes(m.id));
  return (
    <div className="space-y-6 text-sm">
      <div className="space-y-2">
        <NodeMeta node={node} thinker={props.thinker} />
        <p className="text-base">{node.text}</p>
        {node.notes && <p className="text-mist">{node.notes}</p>}
        {!props.visible.has(node.id) && <p className="text-mist">Hidden by your filters.</p>}
      </div>

      {relations.length > 0 && (
        <section>
          <h3 className="mb-1 font-medium">How it connects</h3>
          <ul className="divide-y divide-line">
            {relations.map((r) => (
              <li key={r.edge.id} className="py-2">
                <p className="text-mist">This point {r.phrase}</p>
                <button
                  type="button"
                  className={jump}
                  onClick={() => props.onSelect(nodeAt(r.other))}
                >
                  {r.other.text}
                </button>
                {r.edge.explanation && <p className="text-mist">{r.edge.explanation}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h3 className="mb-2 font-medium">Where it comes from</h3>
        {node.speaker === 'analyst' && (
          <p className="mb-3 text-mist">
            This is the analyst’s reading. Neither of you said it in these words.
          </p>
        )}
        {from.length === 0 && node.speaker !== 'analyst' && (
          <p className="text-mist">The message it came from is no longer in the transcript.</p>
        )}
        <ul className="space-y-4">
          {from.map((m) => (
            <li key={m.id} className="border-l-2 border-edge pl-3">
              <p className="font-medium">
                {m.role === 'moderator'
                  ? 'Moderator'
                  : speakerLabel(m.role === 'user' ? 'user' : 'opponent', props.thinker)}
              </p>
              <p className="whitespace-pre-wrap text-mist">{m.text}</p>
              <Link
                to={`/debate/${props.sessionId}/report#message-${m.id}`}
                className="inline-flex min-h-11 items-center text-beam underline underline-offset-4"
              >
                Read it in the transcript
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {sources.length > 0 && (
        <section>
          <h3 className="mb-1 font-medium">Sources</h3>
          <ul>
            {sources.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center text-gilt underline underline-offset-4"
                >
                  {s.title}, {s.author}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
