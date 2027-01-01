import { NODE_KIND_LABELS, type ArgumentNode } from '../../domain/analysis.js';
import { KindMark } from './KindMark.js';
import { speakerLabel, STATUS_LABELS, UNCERTAIN_LABEL } from './model.js';

/** Kind, speaker and standing in words. Shared by the outline and the detail pane. */
export function NodeMeta({ node, thinker }: { node: ArgumentNode; thinker: string }) {
  return (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-mist">
      <span className="flex items-center gap-1.5 font-medium text-chalk">
        <KindMark kind={node.kind} />
        {NODE_KIND_LABELS[node.kind]}
      </span>
      <span
        className={
          node.speaker === 'user'
            ? 'text-beam'
            : node.speaker === 'analyst'
              ? 'rounded-sm border border-dashed border-edge px-1.5'
              : ''
        }
      >
        {speakerLabel(node.speaker, thinker)}
      </span>
      {node.status && <span>{STATUS_LABELS[node.status]}</span>}
      {node.uncertain && <span>{UNCERTAIN_LABEL}</span>}
    </span>
  );
}
