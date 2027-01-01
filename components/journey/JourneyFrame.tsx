import type { ReactNode } from 'react';
import { NavLink } from 'react-router';
import { Page } from '../ui/index.js';

const VIEWS = [
  { to: '/journey', label: 'Overview' },
  { to: '/journey/skills', label: 'Skills' },
  { to: '/journey/journal', label: 'Journal' },
  { to: '/journey/beliefs', label: 'Beliefs' },
];

/** The frame shared by the four Journey pages, so moving between them never shifts the layout. */
export function JourneyFrame({
  title,
  lead,
  children,
}: {
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <Page title={title} lead={lead}>
      <div className="max-w-4xl">
        <nav aria-label="Journey" className="-mt-4 mb-8 border-b border-line">
          <ul className="flex gap-1">
            {VIEWS.map((v) => (
              <li key={v.to}>
                <NavLink
                  to={v.to}
                  end={v.to === '/journey'}
                  className={({ isActive }) =>
                    `-mb-px flex min-h-11 items-center border-b-2 px-2 text-sm focus-visible:-outline-offset-2 ${
                      isActive
                        ? 'border-beam font-medium text-chalk'
                        : 'border-transparent text-mist hover:text-chalk'
                    }`
                  }
                >
                  {v.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        {children}
      </div>
    </Page>
  );
}
