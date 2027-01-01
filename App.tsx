import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { AppShell } from './components/layout/AppShell.js';
import { ErrorBoundary } from './components/layout/ErrorBoundary.js';
import { ButtonLink, EmptyState, Page, Working } from './components/ui/index.js';
import HomePage from './pages/HomePage.js';

const ArenaPage = lazy(() => import('./pages/ArenaPage.js'));
const DebatePage = lazy(() => import('./pages/DebatePage.js'));
const ReportPage = lazy(() => import('./pages/ReportPage.js'));
const LibraryPage = lazy(() => import('./pages/LibraryPage.js'));
const ThinkerPage = lazy(() => import('./pages/ThinkerPage.js'));
const AcademyPage = lazy(() => import('./pages/AcademyPage.js'));
const JourneyPage = lazy(() => import('./pages/JourneyPage.js'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <Page title="Page not found">
      <EmptyState
        title="There is nothing at this address."
        action={<ButtonLink to="/">Go home</ButtonLink>}
      />
    </Page>
  );
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <AppShell>
      <ScrollToTop />
      <ErrorBoundary key={pathname}>
        <Suspense
          fallback={
            <div className="p-10">
              <Working>Loading</Working>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/arena" element={<ArenaPage />} />
            <Route path="/debate/:sessionId" element={<DebatePage />} />
            <Route path="/debate/:sessionId/report" element={<ReportPage />} />
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/library/:slug" element={<ThinkerPage />} />
            <Route path="/academy" element={<AcademyPage />} />
            <Route path="/journey" element={<JourneyPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </AppShell>
  );
}
