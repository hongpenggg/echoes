import type { Mark } from '../replay/model.js';

export function Coaching({ points }: { points: readonly Mark[] }) {
  if (points.length === 0) return null;
  return (
    <section aria-labelledby="coaching" className="measure mb-6">
      <h2 id="coaching" className="mb-2 text-xl">
        What the feedback said
      </h2>
      <ul className="space-y-4">
        {points.map((p) => (
          <li key={p.id}>
            <h3 className="text-sm font-medium">{p.label}</h3>
            {p.excerpt && <p className="text-sm text-mist">About the words “{p.excerpt}”</p>}
            <p className="text-sm text-mist">{p.detail}</p>
            {p.improvement && <p className="text-sm">Try this: {p.improvement}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
