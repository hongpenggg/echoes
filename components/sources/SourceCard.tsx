import { ExternalLink } from 'lucide-react';
import type { Passage, SourceRecord } from '../../domain/library.js';
import { longDate, RIGHTS_WORDS, SOURCE_TYPE_WORDS } from './describe.js';
import { PassageText } from './PassageText.js';

/** Everything we hold about one source, and the passage from it when there is one. */
export function SourceCard({
  source,
  passage,
  heading: Heading = 'h3',
}: {
  source: SourceRecord;
  passage?: Passage;
  heading?: 'h3' | 'h4';
}) {
  const facts: Array<[string, string | undefined]> = [
    ['Author', source.author],
    ['Translator', source.translator],
    ['Written', source.originalDate],
    ['Edition', source.edition],
    ['Type', SOURCE_TYPE_WORDS[source.sourceType]],
    ['Publisher', source.publisher],
    ['Where in the text', passage?.locator],
    ['Rights', [RIGHTS_WORDS[source.rights], source.rightsNote].filter(Boolean).join('. ')],
    ['Last checked', longDate(source.reviewedAt)],
  ];
  return (
    <div className="text-sm">
      <Heading className="text-base font-medium">{source.title}</Heading>
      {passage && (
        <div className="mt-3 space-y-2">
          <PassageText passage={passage} />
          {passage.context && <p className="measure text-mist">{passage.context}</p>}
        </div>
      )}
      <dl className="mt-3 grid grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)] gap-x-4 gap-y-1">
        {facts.map(
          ([term, value]) =>
            value && (
              <div key={term} className="contents">
                <dt className="text-mist">{term}</dt>
                <dd>{value}</dd>
              </div>
            ),
        )}
      </dl>
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex min-h-11 items-center gap-2 text-beam underline underline-offset-4"
      >
        <ExternalLink size={16} aria-hidden="true" />
        Read at {source.publisher} (opens another site)
      </a>
    </div>
  );
}
