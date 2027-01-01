import type { ReactNode } from 'react';
import { BookOpen, GraduationCap, House, Route as Path, Swords } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { useStorageStatus } from '../../services/persistence/store.js';
import { Notice } from '../ui/index.js';

const NAV = [
  { to: '/', label: 'Home', icon: House },
  { to: '/arena', label: 'Arena', icon: Swords, also: '/roundtable' },
  { to: '/library', label: 'Library', icon: BookOpen, also: '/compare' },
  { to: '/academy', label: 'Academy', icon: GraduationCap, also: '/simulations' },
  { to: '/journey', label: 'Journey', icon: Path },
];

/** `also` is a page outside the section's own address that belongs to it. */
const isWithin = (pathname: string, ...sections: (string | undefined)[]) =>
  sections.some((s) => s && (pathname === s || pathname.startsWith(`${s}/`)));

function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <g fill="none" stroke="var(--color-gilt)" strokeWidth="1.5">
          <circle cx="16" cy="16" r="3.5" />
          <circle cx="16" cy="16" r="8.5" opacity=".7" />
          <circle cx="16" cy="16" r="13.5" opacity=".4" />
        </g>
      </svg>
      <span className="text-lg font-normal">Echoes</span>
    </span>
  );
}

function StorageWarning() {
  const status = useStorageStatus();
  if (status === 'saved') return null;
  return (
    <div className="px-5 pt-4 sm:px-10">
      <Notice tone="error" title="Your latest changes are not being saved">
        {status === 'quota_exceeded'
          ? 'This browser has no room left for Echoes. Export what you need, then delete old debates in Journey.'
          : 'This browser is blocking storage, often because of a private window. Your work will be lost when you close this tab.'}
      </Notice>
    </div>
  );
}

/** Navigation on the left on wide screens, along the bottom on phones. */
export function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  // An active debate gets the whole screen; it has its own way out.
  const focused = /^\/(debate|roundtable|simulations)\/[^/]+$/.test(pathname);

  return (
    <div className={focused ? '' : 'lg:pl-52'}>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-signal px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      {!focused && (
        <header className="lg:fixed lg:inset-y-0 lg:left-0 lg:w-52 lg:border-r lg:border-line">
          <div className="px-5 pt-5 lg:px-6 lg:pt-7">
            <Link to="/" aria-label="Echoes, home" className="inline-block">
              <Wordmark />
            </Link>
          </div>
          <nav
            aria-label="Main"
            className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink pb-[env(safe-area-inset-bottom)] lg:static lg:mt-9 lg:border-0 lg:px-3"
          >
            <ul className="flex justify-around lg:block lg:space-y-1">
              {NAV.map(({ to, label, icon: Icon, also }) => {
                const active = to === '/' ? pathname === '/' : isWithin(pathname, to, also);
                return (
                  <li key={to} className="min-w-0 flex-1 lg:flex-none">
                    <Link
                      to={to}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-md text-xs transition-colors focus-visible:-outline-offset-2 lg:min-h-11 lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:text-sm ${
                        active ? 'font-medium text-chalk lg:bg-rise' : 'text-mist hover:text-chalk'
                      }`}
                    >
                      <Icon
                        size={20}
                        strokeWidth={active ? 2.2 : 1.6}
                        className={active ? 'text-beam' : ''}
                        aria-hidden="true"
                      />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </header>
      )}
      <main id="main" tabIndex={-1} className={`outline-none ${focused ? '' : 'pb-16 lg:pb-0'}`}>
        <StorageWarning />
        {children}
      </main>
    </div>
  );
}
