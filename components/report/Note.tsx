import { useId, type ReactNode } from 'react';

/**
 * A margin heading beside its note. The margin is as wide as the transcript's
 * speaker column, so notes and dialogue share one text edge.
 */
export function Note({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section
      aria-labelledby={id}
      className="grid gap-x-8 gap-y-3 border-t border-line py-8 sm:grid-cols-[8rem_minmax(0,1fr)]"
    >
      <h2 id={id} className="font-medium">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
