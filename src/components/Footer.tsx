import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              to="/"
              className="font-display text-xl font-bold tracking-tight text-slate-900"
            >
              TripMate
            </Link>
            <p className="mt-2 text-sm font-medium text-emerald-700">
              Plan Less. Explore More.
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              AI-powered travel planning for tailored day-by-day itineraries, destination discovery
              across India and Tamil Nadu, packing preparation, and real-time budget tracking.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900">Plan & Explore</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/planner" className="transition-colors hover:text-sky-700">
                  AI Trip Planner
                </Link>
              </li>
              <li>
                <Link to="/explore" className="transition-colors hover:text-sky-700">
                  Destination Explorer
                </Link>
              </li>
              <li>
                <Link to="/checklist" className="transition-colors hover:text-sky-700">
                  Travel Checklist
                </Link>
              </li>
              <li>
                <Link to="/budget" className="transition-colors hover:text-sky-700">
                  Budget Calculator
                </Link>
              </li>
              <li>
                <Link to="/trips" className="transition-colors hover:text-sky-700">
                  My Trips Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900">Connect</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <a
                  href="mailto:hello@tripmate-travel.app"
                  className="transition-colors hover:text-sky-700"
                >
                  hello@tripmate-travel.app
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>Chennai, Tamil Nadu, India</span>
              </li>
              <li className="pt-2">
                <div className="flex items-center gap-4 text-sm font-medium text-slate-600">
                  <Link to="/assistant" className="transition-colors hover:text-sky-700">
                    TripMate AI
                  </Link>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <a
                    href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-sky-700"
                  >
                    Maps Terms
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} TripMate. All saved trips stay locally in your browser.</p>
          <p>
            Interactive destination maps powered by Google Maps Platform.{' '}
            <a
              href="https://policies.google.com/privacy?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-slate-700"
            >
              Google Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
