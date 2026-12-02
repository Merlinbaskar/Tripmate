import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Plus, Trash2 } from 'lucide-react';
import { CHECKLIST_CATEGORIES, DEFAULT_CHECKLIST_SEED } from '../data/destinations';
import type { ChecklistCategory, ChecklistItem, SavedTrip } from '../types/travel';
import {
  loadChecklistItems,
  loadSavedTrips,
  saveChecklistItems,
} from '../utils/storage';

const PRESET_PACKS: Record<string, { text: string; category: ChecklistCategory }[]> = {
  'Hill Station': [
    { text: 'Warm fleece or thermal layering jacket', category: 'Clothing' },
    { text: 'Waterproof windcheater & compact umbrella', category: 'Travel accessories' },
    { text: 'Motion-sickness tablets for mountain hairpin bends', category: 'Medicines' },
    { text: 'Woolen socks & grippy walking shoes', category: 'Clothing' },
  ],
  Beach: [
    { text: 'Quick-dry swimwear & lightweight linen shirts', category: 'Clothing' },
    { text: 'Waterproof phone pouch & microfiber beach towel', category: 'Travel accessories' },
    { text: 'Reef-safe SPF 50+ sunscreen & aloe gel', category: 'Personal essentials' },
    { text: 'Polarized sunglasses & flip-flops', category: 'Travel accessories' },
  ],
};

export function ChecklistPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [trips, setTrips] = useState<SavedTrip[]>([]);
  const [selectedTripId, setSelectedTripId] = useState<string>(
    searchParams.get('tripId') || 'general'
  );
  const [allItems, setAllItems] = useState<ChecklistItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<'All' | ChecklistCategory>('All');
  const [newItemText, setNewItemText] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<ChecklistCategory>('Documents');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setTrips(loadSavedTrips());
    setAllItems(loadChecklistItems());
  }, []);

  useEffect(() => {
    const paramTrip = searchParams.get('tripId');
    if (paramTrip) setSelectedTripId(paramTrip);
  }, [searchParams]);

  const updateAllItems = (next: ChecklistItem[]) => {
    setAllItems(next);
    saveChecklistItems(next);
  };

  const tripItems = useMemo(
    () => allItems.filter((item) => item.tripId === selectedTripId),
    [allItems, selectedTripId]
  );

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return tripItems;
    return tripItems.filter((item) => item.category === activeCategory);
  }, [tripItems, activeCategory]);

  const completedCount = useMemo(
    () => tripItems.filter((item) => item.completed).length,
    [tripItems]
  );

  const completionPct =
    tripItems.length === 0 ? 0 : Math.round((completedCount / tripItems.length) * 100);

  const handleAddItem = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newItemText.trim();
    if (!trimmed) {
      setError('Enter an item name before adding to your checklist.');
      return;
    }
    setError(null);
    const created: ChecklistItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      text: trimmed,
      category: newItemCategory,
      completed: false,
      tripId: selectedTripId,
    };
    updateAllItems([created, ...allItems]);
    setNewItemText('');
  };

  const toggleItem = (id: string) => {
    updateAllItems(
      allItems.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteItem = (id: string) => {
    updateAllItems(allItems.filter((item) => item.id !== id));
  };

  const addStarterPack = (packName: 'Essentials' | 'Hill Station' | 'Beach') => {
    const existingLower = new Set(tripItems.map((i) => i.text.toLowerCase()));
    const source =
      packName === 'Essentials'
        ? DEFAULT_CHECKLIST_SEED
        : PRESET_PACKS[packName].map((p) => ({ ...p, completed: false }));

    const additions: ChecklistItem[] = source
      .filter((s) => !existingLower.has(s.text.toLowerCase()))
      .map((s, idx) => ({
        id: `preset-${Date.now()}-${idx}`,
        text: s.text,
        category: s.category,
        completed: false,
        tripId: selectedTripId,
      }));

    if (additions.length > 0) {
      updateAllItems([...additions, ...allItems]);
    }
  };

  const handleTripSelect = (id: string) => {
    setSelectedTripId(id);
    if (id === 'general') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ tripId: id }, { replace: true });
    }
  };

  const selectedTrip = trips.find((t) => t.id === selectedTripId);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold text-emerald-700">Travel Preparation</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Smart Travel Checklist
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Organize documents, clothing, electronics, medicines, and essentials with real-time
            completion tracking saved automatically to your browser.
          </p>
        </div>

        <div className="w-full sm:w-64">
          <label htmlFor="checklist-trip-select" className="block text-xs font-semibold text-slate-700">
            Active Trip List
          </label>
          <select
            id="checklist-trip-select"
            value={selectedTripId}
            onChange={(e) => handleTripSelect(e.target.value)}
            className="mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
          >
            <option value="general">General Travel Checklist</option>
            {trips.map((t) => (
              <option key={t.id} value={t.id}>
                {t.destination} ({t.startDate})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Progress Summary Card */}
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs text-slate-500">
              {selectedTrip ? `Checklist for ${selectedTrip.itinerary.title}` : 'General Packing Progress'}
            </p>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-mono text-3xl font-bold text-slate-900 tabular-nums">
                {completionPct}%
              </span>
              <span className="text-sm text-slate-600 tabular-nums">
                {completedCount} of {tripItems.length} items packed
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">Quick add pack:</span>
            <button
              type="button"
              onClick={() => addStarterPack('Essentials')}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-600 hover:bg-sky-50 hover:text-sky-800 whitespace-nowrap"
            >
              + Core Essentials
            </button>
            <button
              type="button"
              onClick={() => addStarterPack('Hill Station')}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-800 whitespace-nowrap"
            >
              + Hill Station Pack
            </button>
            <button
              type="button"
              onClick={() => addStarterPack('Beach')}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-600 hover:bg-sky-50 hover:text-sky-800 whitespace-nowrap"
            >
              + Beach Pack
            </button>
          </div>
        </div>

        <div
          className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={completionPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Packing checklist completion percentage"
        >
          <div
            className="h-full rounded-full bg-emerald-600 transition-transform duration-300 ease-out"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </section>

      {/* Add Custom Item Form */}
      <form
        onSubmit={handleAddItem}
        className="mt-6 rounded-2xl border border-slate-200 bg-white p-5"
        noValidate
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-6">
            <label htmlFor="new-checklist-item" className="sr-only">
              Custom packing item
            </label>
            <input
              id="new-checklist-item"
              type="text"
              value={newItemText}
              onChange={(e) => {
                setNewItemText(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Add custom item (e.g., DSLR extra battery, rain poncho, trekking poles)..."
              className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-4">
            <label htmlFor="new-checklist-cat" className="sr-only">
              Category
            </label>
            <select
              id="new-checklist-cat"
              value={newItemCategory}
              onChange={(e) => setNewItemCategory(e.target.value as ChecklistCategory)}
              className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none"
            >
              {CHECKLIST_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-sky-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-sky-800 whitespace-nowrap"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Item</span>
            </button>
          </div>
        </div>
        {error && (
          <p className="mt-2 text-xs font-medium text-rose-700" role="alert">
            {error}
          </p>
        )}
      </form>

      {/* Category Filter Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setActiveCategory('All')}
          className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap tabular-nums ${
            activeCategory === 'All'
              ? 'bg-slate-900 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          All ({tripItems.length})
        </button>
        {CHECKLIST_CATEGORIES.map((cat) => {
          const count = tripItems.filter((i) => i.category === cat).length;
          const done = tripItems.filter((i) => i.category === cat && i.completed).length;
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap tabular-nums ${
                active
                  ? 'bg-sky-700 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {cat} ({done}/{count})
            </button>
          );
        })}
      </div>

      {/* Checklist Items List */}
      <section className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {visibleItems.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-display text-base font-semibold text-slate-900">
              No items in this list yet
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Add a custom item above or load the Core Essentials pack to get started quickly.
            </p>
            <button
              type="button"
              onClick={() => addStarterPack('Essentials')}
              className="mt-4 inline-flex min-h-10 items-center justify-center rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800"
            >
              Load Core Essentials
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {visibleItems.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-slate-50/70"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="flex min-w-0 flex-1 items-center gap-3.5 text-left"
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      item.completed
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {item.completed && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm ${
                        item.completed ? 'text-slate-400 line-through' : 'text-slate-900'
                      }`}
                    >
                      {item.text}
                    </p>
                    <p className="text-xs text-slate-500">{item.category}</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => deleteItem(item.id)}
                  aria-label={`Delete ${item.text}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
