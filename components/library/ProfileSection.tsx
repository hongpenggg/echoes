import type { ReactNode } from 'react';

/** A section of a long profile that the page navigation can jump to. */
export function ProfileSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-20 pt-14">
      <h2 id={`${id}-heading`} className="mb-4 text-xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="measure list-disc space-y-1 pl-5 marker:text-edge">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}
