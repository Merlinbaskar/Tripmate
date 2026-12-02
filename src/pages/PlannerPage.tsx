import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  BookmarkCheck,
  Calculator,
  CheckSquare,
  Compass,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import type { GeneratedItinerary, SavedTrip } from '../types/travel';
import { addSavedTrip, saveBudgetState } from '../utils/storage';
import { ItineraryTimeline } from '../components/ItineraryTimeline';

const TRIP_TYPES = ['Adventure', 'Family', 'Solo', 'Couple', 'Friends'];
const TRANSPORT_MODES = ['Train', 'Flight', 'Car / Road Trip', 'Bus', 'Mixed'];
const QUICK_PREFERENCES = [
  'Local cuisine',
  'Scenic viewpoints',
  'Heritage & temples',
  'Nature & walks',
  'Budget-friendly',
  'Relaxed pace',
  'Photography',
];

function getDefaultDate(daysAhead: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return date.toISOString().split('T')[0];
}

export function PlannerPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [destination, setDestination] = useState(searchParams.get('destination') || '');
  const [origin, setOrigin] = useState(searchParams.get('origin') || 'Chennai');
  const [startDate, setStartDate] = useState(
    searchParams.get('startDate') || getDefaultDate(14)
  );
  const [endDate, setEndDate] = useState(searchParams.get('endDate') || getDefaultDate(16));
  const [travelers, setTravelers] = useState(
    Math.max(1, Number(searchParams.get('travelers')) || 2)
  );
  const [budget, setBudget] = useState(
    Math.max(1000, Number(searchParams.get('budget')) || 20000)
  );
  const [tripType, setTripType] = useState(searchParams.get('tripType') || 'Friends');
  const [transport, setTransport] = useState(searchParams.get('transport') || 'Train');
  const [preferences, setPreferences] = useState(searchParams.get('preferences') || '');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [itinerary, setItinerary] = useState<GeneratedItinerary | null>(null);
  const [savedTripId, setSavedTripId] = useState<string | null>(null);

  useEffect(() => {
    const paramDest = searchParams.get('destination');
    if (paramDest) setDestination(paramDest);
    const paramStart = searchParams.get('startDate');
    if (paramStart) setStartDate(paramStart);
    const paramEnd = searchParams.get('endDate');
    if (paramEnd) setEndDate(paramEnd);
    const paramTravelers = searchParams.get('travelers');
    if (paramTravelers) setTravelers(Math.max(1, Number(paramTravelers) || 2));
    const paramBudget = searchParams.get('budget');
    if (paramBudget) setBudget(Math.max(1000, Number(paramBudget) || 20000));
    const paramType = searchParams.get('tripType');
    if (paramType) setTripType(paramType);
    const paramTransport = searchParams.get('transport');
    if (paramTransport) setTransport(paramTransport);
    const paramPrefs = searchParams.get('preferences');
    if (paramPrefs) setPreferences(paramPrefs);
  }, [searchParams]);

  const togglePreferenceTag = (tag: string) => {
    const parts = preferences
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const exists = parts.some((p) => p.toLowerCase() === tag.toLowerCase());
    if (exists) {
      setPreferences(parts.filter((p) => p.toLowerCase() !== tag.toLowerCase()).join(', '));
    } else {
      setPreferences([...parts, tag].join(', '));
    }
  };

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSavedTripId(null);

    if (!destination.trim() || destination.trim().length < 2) {
      setError('Please enter a destination (at least 2 characters).');
      return;
    }
    if (!startDate || !endDate) {
      setError('Please select both start and end dates.');
      return;
    }
    if (new Date(endDate) < new Date(startDate)) {
      setError('End date must be on or after the start date.');
      return;
    }
    const daySpan =
      Math.round((new Date(endDate).getTime() - new Date(startDate).getTime()) / 86400000) + 1;
    if (daySpan > 10) {
      setError('Please select a trip duration between 1 and 10 days for detailed day-wise schedules.');
      return;
    }
    if (travelers < 1 || travelers > 50) {
      setError('Travelers must be between 1 and 50.');
      return;
    }
    if (budget < 1000) {
      setError('Please enter a total budget of at least ₹1,000.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination: destination.trim(),
          origin: origin.trim(),
          startDate,
          endDate,
          travelers,
          budget,
          tripType,
          transport,
          preferences: preferences.trim(),
        }),
      });

      const data = (await res.json()) as { itinerary?: GeneratedItinerary; error?: string };
      if (!res.ok || !data.itinerary) {
        throw new Error(data.error || 'Could not generate itinerary. Please try again.');
      }

      setItinerary(data.itinerary);
      setTimeout(() => {
        document
          .getElementById('generated-itinerary-output')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Network error while contacting TripMate AI. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTrip = () => {
    if (!itinerary) return;
    const id = `trip-${Date.now()}`;
    const newTrip: SavedTrip = {
      id,
      createdAt: new Date().toISOString(),
      destination: destination.trim(),
      origin: origin.trim(),
      startDate,
      endDate,
      travelers,
      budget,
      tripType,
      transport,
      preferences: preferences.trim(),
      itinerary,
    };
    addSavedTrip(newTrip);
    setSavedTripId(id);
  };

  const handleOpenInBudget = () => {
    if (!itinerary) return;
    saveBudgetState({
      tripId: savedTripId || 'standalone',
      targetBudget: budget,
      travelers,
      days: itinerary.days.length,
      costs: itinerary.costBreakdown,
    });
    navigate('/budget');
  };

  const handleReset = () => {
    setDestination('');
    setOrigin('Chennai');
    setStartDate(getDefaultDate(14));
    setEndDate(getDefaultDate(16));
    setTravelers(2);
    setBudget(20000);
    setTripType('Friends');
    setTransport('Train');
    setPreferences('');
    setItinerary(null);
    setError(null);
    setSavedTripId(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold text-sky-700">AI Trip Planner</p>
        <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Generate Your Personalized Itinerary
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          Share your destination, travel dates, budget, and preferences. TripMate builds a realistic
          day-by-day schedule complete with places, food picks, transport, and stay estimates.
        </p>
      </div>

      {/* Trip Planning Form */}
      <form
        onSubmit={handleGenerate}
        className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
        noValidate
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <label htmlFor="planner-dest" className="block text-xs font-semibold text-slate-700">
              Destination <span className="text-rose-600">*</span>
            </label>
            <input
              id="planner-dest"
              type="text"
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g., Ooty, Kodaikanal, Goa, Jaipur, Kyoto"
              className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="planner-origin" className="block text-xs font-semibold text-slate-700">
              Starting Location
            </label>
            <input
              id="planner-origin"
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              placeholder="e.g., Chennai, Bengaluru, Mumbai"
              className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="planner-start" className="block text-xs font-semibold text-slate-700">
              Start Date <span className="text-rose-600">*</span>
            </label>
            <input
              id="planner-start"
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="planner-end" className="block text-xs font-semibold text-slate-700">
              End Date <span className="text-rose-600">*</span>
            </label>
            <input
              id="planner-end"
              type="date"
              required
              min={startDate}
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="planner-travelers"
              className="block text-xs font-semibold text-slate-700"
            >
              Number of Travelers <span className="text-rose-600">*</span>
            </label>
            <input
              id="planner-travelers"
              type="number"
              min={1}
              max={50}
              value={travelers}
              onChange={(e) => setTravelers(Math.max(1, Number(e.target.value) || 1))}
              className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="planner-budget" className="block text-xs font-semibold text-slate-700">
              Total Budget (₹ INR) <span className="text-rose-600">*</span>
            </label>
            <input
              id="planner-budget"
              type="number"
              min={1000}
              step={500}
              value={budget}
              onChange={(e) => setBudget(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1.5 h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Trip Type & Transportation Segmented Controls */}
        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-100 pt-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold text-slate-700">Trip Type</p>
            <div className="mt-2 flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1">
              {TRIP_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setTripType(type)}
                  className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    tripType === type
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-700">Transportation Preference</p>
            <div className="mt-2 flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1">
              {TRANSPORT_MODES.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTransport(mode)}
                  className={`flex-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    transport === mode
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Travel Preferences */}
        <div className="mt-6 border-t border-slate-100 pt-6">
          <label htmlFor="planner-prefs" className="block text-xs font-semibold text-slate-700">
            Travel Preferences & Interests
          </label>
          <textarea
            id="planner-prefs"
            rows={2}
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
            placeholder="Describe what you love — e.g., vegetarian South Indian food, quiet viewpoints, photography spots, child-friendly pace..."
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none"
          />
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">Quick add:</span>
            {QUICK_PREFERENCES.map((tag) => {
              const active = preferences.toLowerCase().includes(tag.toLowerCase());
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => togglePreferenceTag(tag)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'border-sky-600 bg-sky-50 text-sky-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {active ? `✓ ${tag}` : `+ ${tag}`}
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
          >
            {error}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-6">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset Form</span>
          </button>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-sky-700 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Generating Itinerary…</span>
              </>
            ) : (
              <>
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Generate AI Itinerary</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Loading Skeleton State */}
      {loading && (
        <div
          aria-live="polite"
          className="mt-10 space-y-6 rounded-2xl border border-slate-200 bg-white p-8"
        >
          <div className="flex items-center gap-3">
            <Loader2 className="h-5 w-5 animate-spin text-sky-700" aria-hidden="true" />
            <p className="font-display text-base font-semibold text-slate-900">
              Crafting your personalized {destination} itinerary…
            </p>
          </div>
          <div className="space-y-4">
            <div className="h-5 w-2/3 animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
            <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
              <div className="h-20 animate-pulse rounded-xl bg-slate-100" />
              <div className="h-20 animate-pulse rounded-xl bg-slate-100" />
              <div className="h-20 animate-pulse rounded-xl bg-slate-100" />
            </div>
          </div>
        </div>
      )}

      {/* Generated Itinerary Output */}
      {!loading && itinerary && (
        <div id="generated-itinerary-output" className="mt-10 space-y-6">
          {/* Action Toolbar */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:px-6">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {savedTripId
                  ? 'Saved to My Trips Dashboard'
                  : 'Itinerary ready — save it to manage checklists and edits'}
              </p>
              <p className="text-xs text-slate-500">
                Sync costs directly into the Budget Calculator or access it anytime under My Trips.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {savedTripId ? (
                <Link
                  to="/trips"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                >
                  <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                  <span>View in My Trips</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleSaveTrip}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                >
                  <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Save Trip</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleOpenInBudget}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
              >
                <Calculator className="h-4 w-4 text-sky-700" aria-hidden="true" />
                <span>Open in Budget</span>
              </button>

              <Link
                to={savedTripId ? `/checklist?tripId=${savedTripId}` : '/checklist'}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
              >
                <CheckSquare className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>Packing Checklist</span>
              </Link>
            </div>
          </div>

          <ItineraryTimeline
            itinerary={itinerary}
            destination={destination}
            travelers={travelers}
          />
        </div>
      )}
    </div>
  );
}
