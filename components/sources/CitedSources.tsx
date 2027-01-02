import { getSource } from '../../content/sources/index.js';
import { getPassage } from '../../content/sources/lookup.js';
import { SourceCard } from './SourceCard.js';

/** Passages the model was given and said it used, by passage id. */
export default function CitedSources({ ids }: { ids: readonly string[] }) {
  const cited = ids.flatMap((id) => {
    const passage = getPassage(id);
    const source = passage && getSource(passage.sourceId);
    return source ? [{ passage, source }] : [];
  });
  if (cited.length === 0) {
    return <p className="text-mist">The cited passages are no longer in the collection.</p>;
  }
  return (
    <ul className="divide-y divide-line">
      {cited.map(({ passage, source }) => (
        <li key={passage.id} className="py-4 first:pt-0">
          <SourceCard source={source} passage={passage} heading="h4" />
        </li>
      ))}
    </ul>
  );
}
