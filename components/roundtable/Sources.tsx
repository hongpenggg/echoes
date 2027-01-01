import { lazy, Suspense } from 'react';

// The source registry is large, so it loads only when something cites it.
const Cite = lazy(() => import('../sources/Cite.js').then((m) => ({ default: m.Cite })));

export function Sources({ ids }: { ids: readonly string[] }) {
  return (
    <Suspense fallback={<p className="text-sm text-mist">Loading sources</p>}>
      <Cite ids={ids} />
    </Suspense>
  );
}
