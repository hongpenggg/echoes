import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { AppShell } from './components/layout/AppShell.js';
import { ErrorBoundary } from './components/layout/ErrorBoundary.js';
import { ButtonLink, EmptyState, Page, Working } from './components/ui/index.js';
import HomePage from './pages/HomePage.js';

const ArenaPage = lazy(() => import('./pages/ArenaPage.js'));
const DebatePage = lazy(() => import('./pages/DebatePage.js'));
const ReportPage = lazy(() => import('./pages/ReportPage.js'));
const ArgumentMapPage = lazy(() => import('./pages/ArgumentMapPage.js'));
const ReplayPage = lazy(() => import('./pages/ReplayPage.js'));
const LibraryPage = lazy(() => import('./pages/LibraryPage.js'));
const ConnectionsPage = lazy(() => import('./pages/ConnectionsPage.js'));
const ComparePage = lazy(() => import('./pages/ComparePage.js'));
const ThinkerPage = lazy(() => import('./pages/ThinkerPage.js'));
const AcademyPage = lazy(() => import('./pages/AcademyPage.js'));
const LessonPage = lazy(() => import('./pages/LessonPage.js'));
const FallaciesPage = lazy(() => import('./pages/FallaciesPage.js'));
const DailyPage = lazy(() => import('./pages/DailyPage.js'));
const JourneyPage = lazy(() => import('./pages/JourneyPage.js'));
const SkillsPage = lazy(() => import('./pages/SkillsPage.js'));
const JournalPage = lazy(() => import('./pages/JournalPage.js'));
const BeliefsPage = lazy(() => import('./pages/BeliefsPage.js'));
const RoundtableSetupPage = lazy(() => import('./pages/RoundtableSetupPage.js'));
const RoundtablePage = lazy(() => import('./pages/RoundtablePage.js'));
const SimulationsPage = lazy(() => import('./pages/SimulationsPage.js'));
const SimulationPage = lazy(() => import('./pages/SimulationPage.js'));

/** New pages start at the top, or at the element named in the address. */
function ScrollToTarget() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }
    // Lazy pages render a little later, so keep looking for a moment.
    let tries = 40;
    const timer = setInterval(() => {
      const target = document.getElementById(id);
      target?.scrollIntoView();
      if (target || --tries === 0) clearInterval(timer);
    }, 50);
    return () => clearInterval(timer);
  }, [pathname, hash]);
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
      <ScrollToTarget />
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
            <Route path="/debate/:sessionId/map" element={<ArgumentMapPage />} />
            <Route path="/debate/:sessionId/replay" element={<ReplayPage />} />
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/library/connections" element={<ConnectionsPage />} />
            <Route path="/library/:slug" element={<ThinkerPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/academy" element={<AcademyPage />} />
            <Route path="/academy/lessons/:lessonId" element={<LessonPage />} />
            <Route path="/academy/fallacies/:fallacyId?" element={<FallaciesPage />} />
            <Route path="/academy/daily" element={<DailyPage />} />
            <Route path="/journey" element={<JourneyPage />} />
            <Route path="/journey/skills" element={<SkillsPage />} />
            <Route path="/journey/journal" element={<JournalPage />} />
            <Route path="/journey/journal/:entryId" element={<JournalPage />} />
            <Route path="/journey/beliefs" element={<BeliefsPage />} />
            <Route path="/journey/beliefs/:beliefId" element={<BeliefsPage />} />
            <Route path="/roundtable" element={<RoundtableSetupPage />} />
            <Route path="/roundtable/:id" element={<RoundtablePage />} />
            <Route path="/simulations" element={<SimulationsPage />} />
            <Route path="/simulations/:runId" element={<SimulationPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </AppShell>
  );
}
