import { Link, useSearchParams } from 'react-router';
import type { Side } from '../components/compare/compare.js';
import { Overview } from '../components/compare/Overview.js';
import { Pickers } from '../components/compare/Pickers.js';
import { ComparisonTable } from '../components/compare/Table.js';
import { useUrlText } from '../components/library/useUrlText.js';
import { EmptyState, Notice, Page, Section } from '../components/ui/index.js';
import { getThinker } from '../content/thinkers/index.js';
import { getProfile } from '../content/thinkers/profiles/index.js';

const SUGGESTIONS = [
  ['socrates', 'confucius'],
  ['machiavelli', 'kant'],
  ['adam_smith', 'karl_marx'],
] as const;

const side = (id: string): Side | undefined => {
  const thinker = getThinker(id);
  return thinker && { thinker, profile: getProfile(id) };
};

export default function ComparePage() {
  const [params, setParams] = useSearchParams();
  const [theme, setTheme] = useUrlText('theme');
  const ids = { a: params.get('a') ?? '', b: params.get('b') ?? '' };
  const a = side(ids.a);
  const b = ids.b === ids.a ? undefined : side(ids.b);
  const unknown = [ids.a, ids.b].some((id) => id && !getThinker(id));

  const write = (patch: { a?: string; b?: string; theme?: string }) => {
    const next = { a: a?.thinker.id ?? '', b: b?.thinker.id ?? '', theme, ...patch };
    setTheme(next.theme);
    setParams(Object.fromEntries(Object.entries(next).filter(([, v]) => v)), { replace: true });
  };

  return (
    <Page
      title="Compare"
      lead="Put two figures side by side, using what their profiles say and the sources behind them."
    >
      {unknown && (
        <div className="mb-6 max-w-4xl">
          <Notice>One of the figures in this address is not in the Library. Choose another.</Notice>
        </div>
      )}
      <Pickers a={a?.thinker.id ?? ''} b={b?.thinker.id ?? ''} theme={theme} onChange={write} />
      {a && b ? (
        <>
          <Overview sides={[a, b]} theme={theme} />
          <Section title="Side by side">
            <ComparisonTable sides={[a, b]} theme={theme} />
          </Section>
        </>
      ) : (
        <EmptyState title={a || b ? 'Choose one more figure.' : 'Choose two figures to compare.'}>
          {!a && !b && (
            <>
              <p>Or try one of these pairs.</p>
              <ul className="mt-2">
                {SUGGESTIONS.map(([x, y]) => (
                  <li key={x}>
                    <Link
                      to={`/compare?a=${x}&b=${y}`}
                      className="inline-flex min-h-11 items-center text-beam underline-offset-4 hover:underline"
                    >
                      {getThinker(x)?.name} and {getThinker(y)?.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </EmptyState>
      )}
    </Page>
  );
}
