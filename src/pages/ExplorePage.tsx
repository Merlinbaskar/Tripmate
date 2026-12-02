import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Map as MapIcon, Search, X } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import type { Destination, DestinationCategory } from '../types/travel';
import { DestinationArtwork } from '../components/DestinationArtwork';
import { DestinationMap } from '../components/DestinationMap';

const CATEGORY_FILTERS: ('All' | DestinationCategory)[] = [
  'All',
  'Tamil Nadu',
  'Hill Stations',
  'Beaches',
  'Historical',
  'Adventure',
  'Popular India',
];

export function ExplorePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | DestinationCategory>('All');
  const [showMapOverview, setShowMapOverview] = useState(false);
  const [activeDest, setActiveDest] = useState<Destination | null>(null);

  useEffect(() => {
    const destId = searchParams.get('dest');
    if (destId) {
      const found = DESTINATIONS.find((d) => d.id === destId);
      if (found) setActiveDest(found);
    }
  }, [searchParams]);

  const filteredDestinations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DESTINATIONS.filter((dest) => {
      const matchesCategory =
        selectedCategory === 'All' || dest.categories.includes(selectedCategory);
      const matchesSearch =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.state.toLowerCase().includes(q) ||
        dest.shortDescription.toLowerCase().includes(q) ||
        dest.categories.some((c) => c.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const openDestination = (dest: Destination) => {
    setActiveDest(dest);
    setSearchParams({ dest: dest.id }, { replace: true });
  };

  const closeDestination = () => {
    setActiveDest(null);
    setSearchParams({}, { replace: true });
  };

  const overviewMapQuery = useMemo(() => {
    if (searchQuery.trim()) return `Tourist places in ${searchQuery.trim()}, India`;
    if (selectedCategory === 'Tamil Nadu') return 'Top tourist places in Tamil Nadu, India';
    if (selectedCategory === 'Hill Stations') return 'Famous hill stations in South India';
    if (selectedCategory === 'Beaches') return 'Best beaches in India';
    if (selectedCategory === 'Historical') return 'Historical monuments in India';
    if (selectedCategory === 'Adventure') return 'Adventure travel destinations in India';
    return 'Popular tourist destinations in India';
  }, [searchQuery, selectedCategory]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-emerald-700">Destination Explorer</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Discover India & Tamil Nadu
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Filter hill stations, coastal escapes, heritage temple towns, and Himalayan adventures,
            or inspect live places on Google Maps before planning your route.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowMapOverview((prev) => !prev)}
          className={`inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:self-end ${
            showMapOverview
              ? 'border-sky-700 bg-sky-700 text-white'
              : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
          }`}
        >
          <MapIcon className="h-4 w-4" aria-hidden="true" />
          <span>{showMapOverview ? 'Hide Map View' : 'Open Map View'}</span>
        </button>
      </div>

      {/* Search and Category Filter Controls */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by city, state, or vibe (e.g., Tamil Nadu, Ooty, beaches, forts)..."
            aria-label="Search destinations"
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Destination categories"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORY_FILTERS.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-sky-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Collapsible Google Maps Overview */}
      {showMapOverview && (
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <DestinationMap
            searchQuery={overviewMapQuery}
            title="Live Destination Map Explorer"
            heightClass="h-[360px] sm:h-[420px]"
          />
        </section>
      )}

      {/* Result Count */}
      <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
        <p className="tabular-nums">
          Showing {filteredDestinations.length} of {DESTINATIONS.length} destinations
        </p>
        {(selectedCategory !== 'All' || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="font-medium text-sky-700 hover:text-sky-900"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Destination Cards Grid */}
      {filteredDestinations.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <h2 className="font-display text-lg font-bold text-slate-900">
            No matching destinations found
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Try clearing your filters or ask our AI Trip Planner to generate a custom itinerary for{' '}
            <span className="font-medium text-slate-900">{searchQuery || 'any city worldwide'}</span>.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Show All Destinations
            </button>
            <Link
              to={`/planner?destination=${encodeURIComponent(searchQuery)}`}
              className="rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800"
            >
              Plan "{searchQuery || 'Custom'}" with AI
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDestinations.map((dest) => (
            <article
              key={dest.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-md"
            >
              <DestinationArtwork
                image={dest.image}
                motif={dest.motif}
                name={dest.name}
                state={dest.state}
                className="h-52 w-full"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                  <span>{dest.state}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dest.categories.slice(0, 2).join(' / ')}</span>
                </div>

                <h2 className="mt-1.5 font-display text-xl font-bold text-slate-900">
                  {dest.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {dest.shortDescription}
                </p>

                <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-xs">
                  <div>
                    <dt className="text-slate-500">Best Time</dt>
                    <dd className="mt-0.5 font-medium text-slate-900">{dest.bestTime}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Estimated Budget</dt>
                    <dd className="mt-0.5 font-mono font-medium text-emerald-700 tabular-nums">
                      {dest.estimatedBudget}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openDestination(dest)}
                    className="inline-flex min-h-10 flex-1 items-center justify-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
                  >
                    Explore
                  </button>
                  <Link
                    to={`/planner?destination=${encodeURIComponent(`${dest.name}, ${dest.state}`)}&budget=${dest.estimatedBudgetValue}`}
                    className="inline-flex min-h-10 items-center justify-center gap-1 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-sky-700 transition-colors hover:border-sky-600 hover:bg-sky-50 whitespace-nowrap"
                  >
                    <span>Plan</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Destination Detail Modal with Live Google Maps */}
      {activeDest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dest-modal-title"
          onClick={closeDestination}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <DestinationArtwork
                image={activeDest.image}
                motif={activeDest.motif}
                name={activeDest.name}
                state={activeDest.state}
                className="h-56 w-full sm:h-64"
              />
              <button
                type="button"
                onClick={closeDestination}
                aria-label="Close destination details"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-sm transition-colors hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{activeDest.state}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDest.categories.join(' · ')}</span>
                </div>
                <h2
                  id="dest-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl"
                >
                  {activeDest.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {activeDest.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 border-y border-slate-100 py-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-slate-500">Best Time to Visit</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">{activeDest.bestTime}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Ideal Duration</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {activeDest.idealDuration}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Estimated Budget</p>
                  <p className="mt-1 font-mono text-sm font-semibold text-emerald-700 tabular-nums">
                    {activeDest.estimatedBudget}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Key Highlights
                </h3>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 text-sm text-slate-700 sm:grid-cols-2">
                  {activeDest.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Live Google Map for this Destination */}
              <div className="border-t border-slate-100 pt-6">
                <DestinationMap
                  searchQuery={`Top tourist attractions in ${activeDest.mapSearchQuery}`}
                  title={`${activeDest.name} Attractions Map`}
                  heightClass="h-[300px]"
                  showSearchInput={false}
                />
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={closeDestination}
                  className="min-h-10 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <Link
                  to={`/planner?destination=${encodeURIComponent(`${activeDest.name}, ${activeDest.state}`)}&budget=${activeDest.estimatedBudgetValue}`}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-sky-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-800 whitespace-nowrap"
                >
                  <span>Plan Trip to {activeDest.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
