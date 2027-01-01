import type { Passage } from '../../domain/library.js';

/** A source's exact words are set apart from our summaries by typeface and by label. */
export function PassageText({ passage }: { passage: Passage }) {
  return passage.kind === 'quote' ? (
    <blockquote className="documented measure border-l-2 border-gilt pl-4">
      {passage.text}
    </blockquote>
  ) : (
    <div className="measure border-l-2 border-line pl-4">
      <p className="text-sm font-medium text-mist">Our summary, not a quotation</p>
      <p>{passage.text}</p>
    </div>
  );
}
