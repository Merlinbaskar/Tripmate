import { useEffect, useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { BudgetState, CostBreakdown, SavedTrip } from '../types/travel';
import {
  formatINR,
  loadBudgetState,
  loadSavedTrips,
  saveBudgetState,
} from '../utils/storage';

const CATEGORY_META: {
  key: keyof CostBreakdown;
  label: string;
  color: string;
  barClass: string;
  maxSlider: number;
}[] = [
  {
    key: 'transport',
    label: 'Transportation',
    color: '#0369A1',
    barClass: 'bg-sky-700',
    maxSlider: 50000,
  },
  {
    key: 'accommodation',
    label: 'Accommodation',
    color: '#059669',
    barClass: 'bg-emerald-600',
    maxSlider: 60000,
  },
  {
    key: 'food',
    label: 'Food & Dining',
    color: '#0284C7',
    barClass: 'bg-sky-500',
    maxSlider: 30000,
  },
  {
    key: 'activities',
    label: 'Activities & Entry Fees',
    color: '#0D9488',
    barClass: 'bg-teal-600',
    maxSlider: 25000,
  },
  {
    key: 'shopping',
    label: 'Shopping & Souvenirs',
    color: '#475569',
    barClass: 'bg-slate-600',
    maxSlider: 20000,
  },
  {
    key: 'other',
    label: 'Other Expenses',
    color: '#94A3B8',
    barClass: 'bg-slate-400',
    maxSlider: 15000,
  },
];

export function BudgetPage() {
  const [budget, setBudget] = useState<BudgetState>(() => loadBudgetState());
  const [savedTrips, setSavedTrips] = useState<SavedTrip[]>([]);

  useEffect(() => {
    setSavedTrips(loadSavedTrips());
  }, []);

  const updateBudget = (next: BudgetState) => {
    setBudget(next);
    saveBudgetState(next);
  };

  const updateCost = (key: keyof CostBreakdown, value: number) => {
    const clean = Math.max(0, Math.round(Number.isFinite(value) ? value : 0));
    updateBudget({
      ...budget,
      costs: {
        ...budget.costs,
        [key]: clean,
      },
    });
  };

  const handleLoadFromTrip = (tripId: string) => {
    if (tripId === 'standalone') {
      updateBudget({ ...budget, tripId: 'standalone' });
      return;
    }
    const found = savedTrips.find((t) => t.id === tripId);
    if (!found) return;
    updateBudget({
      tripId: found.id,
      targetBudget: found.budget,
      travelers: found.travelers,
      days: found.itinerary.days.length,
      costs: { ...found.itinerary.costBreakdown },
    });
  };

  const handleReset = () => {
    updateBudget({
      tripId: 'standalone',
      targetBudget: 25000,
      travelers: 2,
      days: 4,
      costs: {
        transport: 6000,
        accommodation: 8500,
        food: 4200,
        activities: 2800,
        shopping: 1500,
        other: 1000,
      },
    });
  };

  const totalEstimated = useMemo(
    () =>
      budget.costs.transport +
      budget.costs.accommodation +
      budget.costs.food +
      budget.costs.activities +
      budget.costs.shopping +
      budget.costs.other,
    [budget.costs]
  );

  const perPerson = budget.travelers > 0 ? totalEstimated / budget.travelers : totalEstimated;
  const perDayPerPerson = budget.days > 0 ? perPerson / budget.days : perPerson;
  const remaining = budget.targetBudget - totalEstimated;
  const utilizationPct =
    budget.targetBudget > 0 ? Math.round((totalEstimated / budget.targetBudget) * 100) : 0;

  const statusLabel =
    remaining < 0 ? 'Over Budget' : remaining <= budget.targetBudget * 0.1 ? 'Near Limit' : 'Under Budget';
  const statusTextClass =
    remaining < 0 ? 'text-rose-700' : remaining <= budget.targetBudget * 0.1 ? 'text-amber-700' : 'text-emerald-700';

  // SVG Donut Chart geometry
  const donutSegments = useMemo(() => {
    const radius = 64;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    return CATEGORY_META.map((cat) => {
      const value = budget.costs[cat.key];
      const fraction = totalEstimated > 0 ? value / totalEstimated : 0;
      const strokeLength = fraction * circumference;
      const seg = {
        ...cat,
        value,
        pct: Math.round(fraction * 100),
        strokeDasharray: `${strokeLength} ${circumference}`,
        strokeDashoffset: -offset,
      };
      offset += strokeLength;
      return seg;
    });
  }, [budget.costs, totalEstimated]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold text-sky-700">Financial Planning</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Travel Budget Calculator
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Adjust transport, stay, food, activity, and shopping expenses dynamically to monitor
            per-person costs and remaining budget.
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          {savedTrips.length > 0 && (
            <div className="w-56">
              <label htmlFor="budget-trip-load" className="block text-xs font-semibold text-slate-700">
                Load from Saved Trip
              </label>
              <select
                id="budget-trip-load"
                value={budget.tripId}
                onChange={(e) => handleLoadFromTrip(e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-sky-600 focus:outline-none"
              >
                <option value="standalone">Custom Calculator</option>
                {savedTrips.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.destination} ({t.startDate})
                  </option>
                ))}
              </select>
            </div>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Top KPI Summary Strip */}
      <section className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-b border-slate-100 pb-4 sm:border-r sm:border-b-0 sm:pr-4 sm:pb-0">
          <p className="text-xs text-slate-500">Total Estimated Cost</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {formatINR(totalEstimated)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {utilizationPct}% of target budget
          </p>
        </div>

        <div className="border-b border-slate-100 pb-4 lg:border-r lg:border-b-0 lg:pr-4 lg:pb-0">
          <p className="text-xs text-slate-500">Per-Person Budget</p>
          <p className="mt-1 font-mono text-2xl font-bold text-sky-800 tabular-nums">
            {formatINR(perPerson)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            Split across {budget.travelers} {budget.travelers === 1 ? 'traveler' : 'travelers'}
          </p>
        </div>

        <div className="border-b border-slate-100 pb-4 sm:border-r sm:border-b-0 sm:pr-4 sm:pb-0">
          <p className="text-xs text-slate-500">Daily Average / Person</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {formatINR(perDayPerPerson)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            Across {budget.days} {budget.days === 1 ? 'day' : 'days'}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Remaining Budget · {statusLabel}</p>
          <p className={`mt-1 font-mono text-2xl font-bold tabular-nums ${statusTextClass}`}>
            {remaining < 0 ? `-${formatINR(Math.abs(remaining))}` : formatINR(remaining)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            Target: {formatINR(budget.targetBudget)}
          </p>
        </div>
      </section>

      {/* Main Split: Expense Inputs + Visual Breakdown */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Target & Expense Controls */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-slate-900">Trip Parameters</h2>

          <div className="mt-4 grid grid-cols-1 gap-4 border-b border-slate-100 pb-6 sm:grid-cols-3">
            <div>
              <label
                htmlFor="budget-target"
                className="block text-xs font-semibold text-slate-700"
              >
                Target Budget (₹)
              </label>
              <input
                id="budget-target"
                type="number"
                min={1000}
                step={500}
                value={budget.targetBudget}
                onChange={(e) =>
                  updateBudget({
                    ...budget,
                    targetBudget: Math.max(0, Number(e.target.value) || 0),
                  })
                }
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="budget-travelers"
                className="block text-xs font-semibold text-slate-700"
              >
                Travelers
              </label>
              <input
                id="budget-travelers"
                type="number"
                min={1}
                max={50}
                value={budget.travelers}
                onChange={(e) =>
                  updateBudget({
                    ...budget,
                    travelers: Math.max(1, Number(e.target.value) || 1),
                  })
                }
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="budget-days" className="block text-xs font-semibold text-slate-700">
                Trip Days
              </label>
              <input
                id="budget-days"
                type="number"
                min={1}
                max={60}
                value={budget.days}
                onChange={(e) =>
                  updateBudget({
                    ...budget,
                    days: Math.max(1, Number(e.target.value) || 1),
                  })
                }
                className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <h3 className="mt-6 font-display text-base font-bold text-slate-900">
            Expense Categories
          </h3>

          <div className="mt-4 space-y-5">
            {CATEGORY_META.map((cat) => {
              const val = budget.costs[cat.key];
              return (
                <div key={cat.key} className="space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor={`cost-${cat.key}`}
                      className="text-sm font-medium text-slate-800"
                    >
                      {cat.label}
                    </label>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs text-slate-400">₹</span>
                      <input
                        id={`cost-${cat.key}`}
                        type="number"
                        min={0}
                        step={250}
                        value={val}
                        onChange={(e) => updateCost(cat.key, Number(e.target.value))}
                        className="h-9 w-28 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-right font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={Math.max(cat.maxSlider, val)}
                    step={250}
                    value={val}
                    aria-label={`${cat.label} slider`}
                    onChange={(e) => updateCost(cat.key, Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-sky-700"
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Visual Donut Chart + Allocation Bars */}
        <section className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 lg:col-span-5">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">Expense Breakdown</h2>
            <p className="mt-1 text-xs text-slate-500">
              Share of total estimated cost by spending category
            </p>

            {/* SVG Donut Chart */}
            <div className="my-6 flex items-center justify-center">
              <div className="relative h-48 w-48">
                <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="80"
                    cy="80"
                    r="64"
                    fill="none"
                    stroke="#F1F5F9"
                    strokeWidth="18"
                  />
                  {donutSegments.map((seg) =>
                    seg.value > 0 ? (
                      <circle
                        key={seg.key}
                        cx="80"
                        cy="80"
                        r="64"
                        fill="none"
                        stroke={seg.color}
                        strokeWidth="18"
                        strokeDasharray={seg.strokeDasharray}
                        strokeDashoffset={seg.strokeDashoffset}
                        className="transition-all duration-300"
                      />
                    ) : null
                  )}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xs text-slate-500">Total</span>
                  <span className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                    {formatINR(totalEstimated)}
                  </span>
                </div>
              </div>
            </div>

            {/* Category Progress Bars */}
            <div className="space-y-3.5">
              {donutSegments.map((seg) => (
                <div key={seg.key}>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-medium text-slate-800">{seg.label}</span>
                    <span className="font-mono text-slate-600 tabular-nums">
                      {formatINR(seg.value)} · {seg.pct}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${seg.barClass} transition-all duration-300`}
                      style={{ width: `${seg.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-700">Budget Utilization</span>
              <span className={`font-mono tabular-nums ${statusTextClass}`}>
                {utilizationPct}% · {statusLabel}
              </span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  remaining < 0
                    ? 'bg-rose-600'
                    : remaining <= budget.targetBudget * 0.1
                      ? 'bg-amber-500'
                      : 'bg-emerald-600'
                }`}
                style={{ width: `${Math.min(100, Math.max(0, utilizationPct))}%` }}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
