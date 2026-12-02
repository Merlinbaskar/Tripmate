import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Users } from 'lucide-react';
import { DESTINATIONS, HERO_IMAGE, TRENDING_EXPERIENCES } from '../data/destinations';
import { DestinationArtwork } from '../components/DestinationArtwork';

function getDefaultDate(daysAhead: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return date.toISOString().split('T')[0];
}

const FEATURES = [
  {
    index: '01.',
    title: 'AI Day-by-Day Itineraries',
    description:
      'Enter your destination, dates, budget, and travel style to generate realistic morning, afternoon, and evening schedules with dining and stay suggestions.',
    cta: 'Open AI Planner',
    to: '/planner',
  },
  {
    index: '02.',
    title: 'Curated India & Tamil Nadu Discovery',
    description:
      'Browse hill stations, beaches, heritage temple towns, and Himalayan passes with live Google Maps pins and seasonal budget estimates.',
    cta: 'Browse Destinations',
    to: '/explore',
  },
  {
    index: '03.',
    title: 'Smart Preparation Checklist',
    description:
      'Organize documents, clothing, electronics, medicines, and essentials by trip with instant completion tracking stored right in your browser.',
    cta: 'Manage Checklist',
    to: '/checklist',
  },
  {
    index: '04.',
    title: 'Dynamic Budget Calculator',
    description:
      'Adjust transport, stays, meals, activities, and shopping in real time to see total spend, per-person cost, and remaining headroom.',
    cta: 'Calculate Budget',
    to: '/budget',
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState(() => getDefaultDate(14));
  const [endDate, setEndDate] = useState(() => getDefaultDate(17));
  const [travelers, setTravelers] = useState(2);
  const [formError, setFormError] = useState<string | null>(null);

  const popularDestinations = DESTINATIONS.slice(0, 5);

  const handlePlanSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = destination.trim();
    if (!cleaned) {
      setFormError('Enter a destination (for example: Ooty, Goa, or Jaipur) to begin.');
      return;
    }
    if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
      setFormError('Return date must be on or after the departure date.');
      return;
    }
    setFormError(null);
    const params = new URLSearchParams({
      destination: cleaned,
      startDate,
      endDate,
      travelers: String(travelers),
    });
    navigate(`/planner?${params.toString()}`);
  };

  return (
    <div>
      {/* Full-Width Editorial Hero Section */}
      <section className="relative overflow-hidden bg-slate-900">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Golden sunrise overlooking green terraced mountain hills curving toward a serene blue bay"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/55 to-slate-950/85" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-emerald-300">
              Plan Less. Explore More.
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your Next Adventure Starts Here
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Build personalized day-by-day itineraries with AI, explore Tamil Nadu and India’s
              finest destinations on Google Maps, and track packing and budgets in one workspace.
            </p>
          </div>

          {/* Integrated Trip Quick-Search Bar */}
          <form
            onSubmit={handlePlanSubmit}
            className="mt-10 rounded-2xl border border-white/15 bg-white p-4 shadow-xl sm:p-5"
            noValidate
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
              <div className="md:col-span-4">
                <label
                  htmlFor="hero-destination"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Destination
                </label>
                <div className="relative mt-1.5">
                  <MapPin
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-destination"
                    type="text"
                    value={destination}
                    onChange={(e) => {
                      setDestination(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="Ooty, Goa, Jaipur, Ladakh..."
                    className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 md:col-span-4">
                <div>
                  <label
                    htmlFor="hero-start-date"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Start Date
                  </label>
                  <div className="relative mt-1.5">
                    <Calendar
                      className="pointer-events-none absolute top-1/2 left-2.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="hero-start-date"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pr-2 pl-8 font-mono text-xs text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="hero-end-date"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    End Date
                  </label>
                  <div className="relative mt-1.5">
                    <Calendar
                      className="pointer-events-none absolute top-1/2 left-2.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="hero-end-date"
                      type="date"
                      value={endDate}
                      min={startDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pr-2 pl-8 font-mono text-xs text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="md:col-span-2">
                <label
                  htmlFor="hero-travelers"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Travelers
                </label>
                <div className="relative mt-1.5">
                  <Users
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-travelers"
                    type="number"
                    min={1}
                    max={30}
                    value={travelers}
                    onChange={(e) => setTravelers(Math.max(1, Number(e.target.value) || 1))}
                    className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-9 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                >
                  <span>Plan My Trip</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {formError && (
              <p className="mt-3 text-xs font-medium text-rose-700" role="alert">
                {formError}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Popular Destinations Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold text-emerald-700">Popular Destinations</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              From Nilgiri Mist to Himalayan Lakes
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 transition-colors hover:text-sky-900 whitespace-nowrap"
          >
            <span>Explore all 12 destinations</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric 2-Row Editorial Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-6">
          {popularDestinations.map((dest, idx) => {
            const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
            const heightClass = idx < 2 ? 'h-64' : 'h-52';
            return (
              <article
                key={dest.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-md ${spanClass}`}
              >
                <DestinationArtwork
                  image={dest.image}
                  motif={dest.motif}
                  name={dest.name}
                  state={dest.state}
                  className={heightClass}
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{dest.state}</span>
                    <span aria-hidden="true">·</span>
                    <span>Best: {dest.bestTime}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{dest.estimatedBudget}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900">
                    {dest.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {dest.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                    <Link
                      to={`/explore?dest=${dest.id}`}
                      className="text-sm font-semibold text-slate-700 transition-colors hover:text-slate-900"
                    >
                      Explore Guide
                    </Link>
                    <Link
                      to={`/planner?destination=${encodeURIComponent(`${dest.name}, ${dest.state}`)}&budget=${dest.estimatedBudgetValue}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 transition-colors hover:text-sky-900"
                    >
                      <span>Plan Trip</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Trending Travel Experiences */}
      <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-sky-700">Trending Travel Experiences</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Ready-to-Customize Routes Across India
            </h2>
          </div>

          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {TRENDING_EXPERIENCES.map((exp) => (
              <div
                key={exp.index}
                className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-sm font-semibold text-sky-700 tabular-nums">
                    {exp.index}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">{exp.title}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span>{exp.location}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{exp.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-medium text-emerald-700 tabular-nums">
                        {exp.budget}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.tripType}</span>
                    </div>
                  </div>
                </div>

                <Link
                  to={`/planner?destination=${encodeURIComponent(exp.destination)}&tripType=${encodeURIComponent(exp.tripType)}&transport=${encodeURIComponent(exp.transport)}&preferences=${encodeURIComponent(exp.preferences)}`}
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 self-start rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-sky-600 hover:bg-sky-50 hover:text-sky-800 whitespace-nowrap shrink-0 sm:self-center"
                >
                  <span>Customize with AI</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Capabilities / Features Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-emerald-700">Complete Travel Workspace</p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Everything Required to Go From Idea to Departure
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {FEATURES.map((feat) => (
            <div
              key={feat.index}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                  {feat.index}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{feat.description}</p>
              </div>
              <div className="mt-6">
                <Link
                  to={feat.to}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 transition-colors hover:text-sky-900"
                >
                  <span>{feat.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout Band */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-slate-900 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <h3 className="font-display text-2xl font-bold text-white">
              Need quick travel advice before booking?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Ask TripMate AI about monsoon weather windows, Tamil Nadu weekend road trips, packing
              for high altitudes, or family-friendly stays.
            </p>
          </div>
          <Link
            to="/assistant"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0"
          >
            <span>Chat with TripMate AI</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
