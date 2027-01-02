import { useEffect, type ReactNode } from 'react';

/** Page frame: title, optional lead and actions, left aligned to one edge. */
export function Page({
  title,
  lead,
  actions,
  children,
  width = 'wide',
}: {
  title: string;
  lead?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  width?: 'wide' | 'reading';
}) {
  useDocumentTitle(title);
  return (
    <div
      className={`px-5 pt-8 pb-20 sm:px-10 sm:pt-14 ${width === 'wide' ? 'max-w-6xl' : 'max-w-3xl'}`}
    >
      <header className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h1 className="text-2xl font-light sm:text-3xl">{title}</h1>
          {lead && <div className="measure mt-3 text-mist">{lead}</div>}
        </div>
        {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
      </header>
      {children}
    </div>
  );
}

export function Section({
  title,
  action,
  children,
  className = '',
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`mt-14 ${className}`}>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 className="text-xl font-normal">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = `${title} | Echoes of Wisdom`;
  }, [title]);
}
