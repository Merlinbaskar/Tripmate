import { useState } from 'react';
import {
  BedDouble,
  Clock,
  Compass,
  MapPin,
  TrainFront,
  Utensils,
} from 'lucide-react';
import type { ActivitySlot, GeneratedItinerary } from '../types/travel';
import { formatINR } from '../utils/storage';
import { DestinationMap } from './DestinationMap';

interface ItineraryTimelineProps {
  itinerary: GeneratedItinerary;
  destination: string;
  travelers: number;
}

const PERIOD_LABELS: { key: 'morning' | 'afternoon' | 'evening'; label: string }[] = [
  { key: 'morning', label: 'Morning' },
  { key: 'afternoon', label: 'Afternoon' },
  { key: 'evening', label: 'Evening' },
];

function ActivityRow({
  periodLabel,
  slot,
  onLocatePlace,
}: {
  periodLabel: string;
  slot: ActivitySlot;
  onLocatePlace: (place: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 border-t border-slate-100 py-5 first:border-t-0 first:pt-0 sm:grid-cols-12">
      <div className="sm:col-span-3">
        <p className="text-xs font-semibold text-sky-800">{periodLabel}</p>
        <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-slate-500 tabular-nums">
          <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span>{slot.time}</span>
        </p>
        <p className="mt-2 font-mono text-xs font-medium text-emerald-700 tabular-nums">
          Est. {formatINR(slot.estimatedCost)}
        </p>
      </div>

      <div className="sm:col-span-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-display text-base font-semibold text-slate-900">{slot.title}</h4>
          <button
            type="button"
            onClick={() => onLocatePlace(slot.place)}
            className="inline-flex items-center gap-1 text-xs font-medium text-sky-700 transition-colors hover:text-sky-900 whitespace-nowrap"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{slot.place}</span>
          </button>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{slot.description}</p>
      </div>
    </div>
  );
}

export function ItineraryTimeline({
  itinerary,
  destination,
  travelers,
}: ItineraryTimelineProps) {
  const [activeDay, setActiveDay] = useState<number | 'all'>('all');
  const [mapQuery, setMapQuery] = useState(`Top tourist attractions in ${destination}`);

  const visibleDays =
    activeDay === 'all'
      ? itinerary.days
      : itinerary.days.filter((d) => d.dayNumber === activeDay);

  const handleLocatePlace = (place: string) => {
    setMapQuery(`${place}, ${destination}`);
    const mapSection = document.getElementById('itinerary-map-section');
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="space-y-10">
      {/* Summary Header & Metric Strip */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>{destination}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{itinerary.days.length} days</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {travelers} {travelers === 1 ? 'traveler' : 'travelers'}
          </span>
        </div>

        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {itinerary.title}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {itinerary.summary}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-500">Estimated Total Cost</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
              {formatINR(itinerary.estimatedTotalBudget)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Per-Person Estimate</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-emerald-700 tabular-nums">
              {formatINR(itinerary.perPersonBudget)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Seasonal Guidance</p>
            <p className="mt-1 text-sm text-slate-700">{itinerary.bestSeasonNote}</p>
          </div>
        </div>
      </div>

      {/* Day Filter Controls + Timeline */}
      <section aria-label="Day-by-day schedule" className="space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h3 className="font-display text-xl font-bold text-slate-900">Day-Wise Schedule</h3>
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setActiveDay('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                activeDay === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Days
            </button>
            {itinerary.days.map((day) => (
              <button
                key={day.dayNumber}
                type="button"
                onClick={() => setActiveDay(day.dayNumber)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap tabular-nums ${
                  activeDay === day.dayNumber
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Day {day.dayNumber}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {visibleDays.map((day) => (
            <article
              key={day.dayNumber}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <p className="font-mono text-xs font-medium text-sky-700 tabular-nums">
                    Day {String(day.dayNumber).padStart(2, '0')} · {day.date}
                  </p>
                  <h4 className="mt-1 font-display text-lg font-bold text-slate-900 sm:text-xl">
                    {day.theme}
                  </h4>
                </div>
              </div>

              <div className="mt-4">
                {PERIOD_LABELS.map(({ key, label }) => (
                  <ActivityRow
                    key={key}
                    periodLabel={label}
                    slot={day[key]}
                    onLocatePlace={handleLocatePlace}
                  />
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-100 pt-5 md:grid-cols-2">
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                    <Utensils className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                    <span>Food Recommendations</span>
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                    {day.foodRecommendations.map((dish, idx) => (
                      <li key={idx}>• {dish}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                    <Compass className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                    <span>Local Tip</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{day.localTip}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Logistics: Transportation & Accommodation */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
          <div className="flex items-center gap-2">
            <TrainFront className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-slate-900">
              Suggested Transportation
            </h3>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {itinerary.transportationSuggestions.map((t, idx) => (
              <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-sm font-semibold text-slate-900">{t.mode}</p>
                  <span className="font-mono text-xs font-medium text-emerald-700 tabular-nums whitespace-nowrap">
                    {formatINR(t.estimatedCost)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{t.details}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
          <div className="flex items-center gap-2">
            <BedDouble className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-slate-900">
              Accommodation Suggestions
            </h3>
          </div>
          <div className="mt-4 divide-y divide-slate-100">
            {itinerary.accommodationSuggestions.map((stay, idx) => (
              <div key={idx} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{stay.name}</p>
                    <p className="text-xs text-slate-500">
                      {stay.tier} · {stay.neighborhood}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-800 tabular-nums whitespace-nowrap">
                    {formatINR(stay.pricePerNight)} / night
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-slate-600">{stay.note}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Tips & Packing */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
          <h3 className="font-display text-lg font-bold text-slate-900">Travel Tips</h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
            {itinerary.travelTips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-sky-700 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
          <h3 className="font-display text-lg font-bold text-slate-900">Packing Highlights</h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600">
            {itinerary.packingHighlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Live Google Map for Destination */}
      <section
        id="itinerary-map-section"
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
      >
        <DestinationMap
          searchQuery={mapQuery}
          title={`Explore ${destination} on Google Maps`}
          heightClass="h-[360px] sm:h-[420px]"
        />
      </section>
    </div>
  );
}
