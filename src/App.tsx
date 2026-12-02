import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { PlannerPage } from './pages/PlannerPage';
import { ExplorePage } from './pages/ExplorePage';
import { ChecklistPage } from './pages/ChecklistPage';
import { BudgetPage } from './pages/BudgetPage';
import { TripsDashboardPage } from './pages/TripsDashboardPage';
import { AssistantPage } from './pages/AssistantPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function FloatingAssistantButton() {
  const { pathname } = useLocation();
  if (pathname === '/assistant') return null;
  return (
    <Link
      to="/assistant"
      className="fixed right-6 bottom-6 z-30 hidden min-h-11 items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-sky-800 whitespace-nowrap sm:inline-flex"
    >
      <MessageSquare className="h-4 w-4 text-emerald-400" aria-hidden="true" />
      <span>TripMate AI</span>
    </Link>
  );
}

export default function App() {
  const [mapsQuotaReached, setMapsQuotaReached] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaReached(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        {mapsQuotaReached && (
          <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-amber-950 underline hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/planner" element={<PlannerPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/checklist" element={<ChecklistPage />} />
            <Route path="/budget" element={<BudgetPage />} />
            <Route path="/trips" element={<TripsDashboardPage />} />
            <Route path="/assistant" element={<AssistantPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
        <FloatingAssistantButton />
      </div>
    </BrowserRouter>
  );
}
