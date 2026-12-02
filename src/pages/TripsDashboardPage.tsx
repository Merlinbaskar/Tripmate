import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calculator,
  CheckSquare,
  Compass,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import { SAMPLE_OOTY_TRIP } from '../data/destinations';
import type { SavedTrip } from '../types/travel';
import {
  addSavedTrip,
  deleteSavedTrip,
  formatINR,
  loadSavedTrips,
  saveBudgetState,
  updateSavedTrip,
} from '../utils/storage';
import { ItineraryTimeline } from '../components/ItineraryTimeline';

export function TripsDashboardPage() {
  const navigate = useNavigate();
  const [trips, setTrips] = useState<SavedTrip[]>([]);
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [editingTrip, setEditingTrip] = useState<SavedTrip | null>(null);

  // Edit form fields
  const [editTitle, setEditTitle] = useState('');
  const [editStartDate, setEditStartDate] = useState('');
  const [editEndDate, setEditEndDate] = useState('');
  const [editTravelers, setEditTravelers] = useState(2);
  const [editBudget, setEditBudget] = useState(15000);
  const [editNotes, setEditNotes] = useState('');
  const [editError, setEditError] = useState<string | null>(null);

  useEffect(() => {
    setTrips(loadSavedTrips());
  }, []);

  const selectedTrip = trips.find((t) => t.id === selectedTripId) || null;

  const handleLoadSampleTrip = () => {
    const updated = addSavedTrip(SAMPLE_OOTY_TRIP);
    setTrips(updated);
  };

  const handleStartEdit = (trip: SavedTrip) => {
    setEditingTrip(trip);
    setEditTitle(trip.itinerary.title);
    setEditStartDate(trip.startDate);
    setEditEndDate(trip.endDate);
    setEditTravelers(trip.travelers);
    setEditBudget(trip.budget);
    setEditNotes(trip.notes || '');
    setEditError(null);
  };

  const handleSaveEdit = (e: FormEvent) => {
    e.preventDefault();
    if (!editingTrip) return;
    if (!editTitle.trim()) {
      setEditError('Trip title cannot be empty.');
      return;
    }
    if (editStartDate && editEndDate && new Date(editEndDate) < new Date(editStartDate)) {
      setEditError('End date must be on or after the start date.');
      return;
    }

    const updatedTrip: SavedTrip = {
      ...editingTrip,
      startDate: editStartDate,
      endDate: editEndDate,
      travelers: Math.max(1, editTravelers),
      budget: Math.max(1000, editBudget),
      notes: editNotes.trim(),
      itinerary: {
        ...editingTrip.itinerary,
        title: editTitle.trim(),
        perPersonBudget: Math.round(
          editingTrip.itinerary.estimatedTotalBudget / Math.max(1, editTravelers)
        ),
      },
    };

    const next = updateSavedTrip(updatedTrip);
    setTrips(next);
    setEditingTrip(null);
  };

  const handleConfirmDelete = (id: string) => {
    const next = deleteSavedTrip(id);
    setTrips(next);
    setConfirmDeleteId(null);
    if (selectedTripId === id) {
      setSelectedTripId(null);
    }
  };

  const handleOpenBudgetForTrip = (trip: SavedTrip) => {
    saveBudgetState({
      tripId: trip.id,
      targetBudget: trip.budget,
      travelers: trip.travelers,
      days: trip.itinerary.days.length,
      costs: { ...trip.itinerary.costBreakdown },
    });
    navigate('/budget');
  };

  // Detail View for Selected Saved Trip
  if (selectedTrip) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setSelectedTripId(null)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 transition-colors hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to My Trips</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleStartEdit(selectedTrip)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Edit Details</span>
            </button>
            <Link
              to={`/checklist?tripId=${selectedTrip.id}`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
            >
              <CheckSquare className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
              <span>Trip Checklist</span>
            </Link>
            <button
              type="button"
              onClick={() => handleOpenBudgetForTrip(selectedTrip)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 whitespace-nowrap"
            >
              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Budget</span>
            </button>
          </div>
        </div>

        {selectedTrip.notes && (
          <div className="mb-6 rounded-xl border border-slate-200 bg-white px-5 py-4">
            <p className="text-xs font-semibold text-slate-500">Personal Trip Notes</p>
            <p className="mt-1 text-sm text-slate-800">{selectedTrip.notes}</p>
          </div>
        )}

        <ItineraryTimeline
          itinerary={selectedTrip.itinerary}
          destination={selectedTrip.destination}
          travelers={selectedTrip.travelers}
        />

        {editingTrip && (
          <EditTripModal
            editTitle={editTitle}
            setEditTitle={setEditTitle}
            editStartDate={editStartDate}
            setEditStartDate={setEditStartDate}
            editEndDate={editEndDate}
            setEditEndDate={setEditEndDate}
            editTravelers={editTravelers}
            setEditTravelers={setEditTravelers}
            editBudget={editBudget}
            setEditBudget={setEditBudget}
            editNotes={editNotes}
            setEditNotes={setEditNotes}
            editError={editError}
            onClose={() => setEditingTrip(null)}
            onSubmit={handleSaveEdit}
          />
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold text-sky-700">Personal Workspace</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            My Trips Dashboard
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Review your saved AI itineraries, update trip details, open packing checklists, and
            track trip budgets. All trips are stored locally in your browser.
          </p>
        </div>

        <Link
          to="/planner"
          className="inline-flex min-h-10 items-center justify-center gap-1.5 self-start rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-800 whitespace-nowrap sm:self-end"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Plan New Trip</span>
        </Link>
      </div>

      {/* Summary Metrics Strip */}
      <section className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-3">
        <div>
          <p className="text-xs text-slate-500">Saved Trips</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {trips.length}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Total Planned Days</p>
          <p className="mt-1 font-mono text-2xl font-bold text-sky-800 tabular-nums">
            {trips.reduce((acc, t) => acc + t.itinerary.days.length, 0)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Combined Estimated Budgets</p>
          <p className="mt-1 font-mono text-2xl font-bold text-emerald-700 tabular-nums">
            {formatINR(trips.reduce((acc, t) => acc + t.itinerary.estimatedTotalBudget, 0))}
          </p>
        </div>
      </section>

      {/* Empty State or Saved Trips List */}
      {trips.length === 0 ? (
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center sm:p-14">
          <Compass className="mx-auto h-8 w-8 text-sky-700" aria-hidden="true" />
          <h2 className="mt-3 font-display text-xl font-bold text-slate-900">
            No planned trips saved yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
            Generate a personalized itinerary in the AI Trip Planner and save it here, or load a
            sample Ooty weekend trip to explore the full dashboard workflow.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/planner"
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-sky-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-800 whitespace-nowrap"
            >
              Plan Your First Trip
            </Link>
            <button
              type="button"
              onClick={handleLoadSampleTrip}
              className="inline-flex min-h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
            >
              Load Sample Trip (Ooty 3 Days)
            </button>
          </div>
        </section>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {trips.map((trip) => (
            <article
              key={trip.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    {trip.destination} · {trip.tripType} · {trip.transport}
                  </span>
                  <span className="font-mono tabular-nums">
                    {trip.startDate} → {trip.endDate}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-xl font-bold text-slate-900">
                  {trip.itinerary.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                  {trip.itinerary.summary}
                </p>

                <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-xs">
                  <div>
                    <dt className="text-slate-500">Duration</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                      {trip.itinerary.days.length} days
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Travelers</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-slate-900 tabular-nums">
                      {trip.travelers}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Est. Budget</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-emerald-700 tabular-nums">
                      {formatINR(trip.itinerary.estimatedTotalBudget)}
                    </dd>
                  </div>
                </dl>

                {trip.notes && (
                  <p className="mt-3 text-xs text-slate-600">
                    <span className="font-semibold text-slate-700">Note:</span> {trip.notes}
                  </p>
                )}
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                {confirmDeleteId === trip.id ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-rose-50 px-3.5 py-2.5 text-xs">
                    <span className="font-medium text-rose-900">Delete this saved trip?</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-md border border-slate-200 bg-white px-3 py-1 font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handleConfirmDelete(trip.id)}
                        className="rounded-md bg-rose-700 px-3 py-1 font-semibold text-white hover:bg-rose-800"
                      >
                        Confirm Delete
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedTripId(trip.id)}
                      className="inline-flex min-h-9 items-center justify-center rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
                    >
                      View Itinerary
                    </button>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <Link
                        to={`/checklist?tripId=${trip.id}`}
                        className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                      >
                        <CheckSquare className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        <span>Checklist</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleOpenBudgetForTrip(trip)}
                        className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                      >
                        <Calculator className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                        <span>Budget</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStartEdit(trip)}
                        aria-label={`Edit ${trip.itinerary.title}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(trip.id)}
                        aria-label={`Delete ${trip.itinerary.title}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {editingTrip && (
        <EditTripModal
          editTitle={editTitle}
          setEditTitle={setEditTitle}
          editStartDate={editStartDate}
          setEditStartDate={setEditStartDate}
          editEndDate={editEndDate}
          setEditEndDate={setEditEndDate}
          editTravelers={editTravelers}
          setEditTravelers={setEditTravelers}
          editBudget={editBudget}
          setEditBudget={setEditBudget}
          editNotes={editNotes}
          setEditNotes={setEditNotes}
          editError={editError}
          onClose={() => setEditingTrip(null)}
          onSubmit={handleSaveEdit}
        />
      )}
    </div>
  );
}

interface EditTripModalProps {
  editTitle: string;
  setEditTitle: (v: string) => void;
  editStartDate: string;
  setEditStartDate: (v: string) => void;
  editEndDate: string;
  setEditEndDate: (v: string) => void;
  editTravelers: number;
  setEditTravelers: (v: number) => void;
  editBudget: number;
  setEditBudget: (v: number) => void;
  editNotes: string;
  setEditNotes: (v: string) => void;
  editError: string | null;
  onClose: () => void;
  onSubmit: (e: FormEvent) => void;
}

function EditTripModal({
  editTitle,
  setEditTitle,
  editStartDate,
  setEditStartDate,
  editEndDate,
  setEditEndDate,
  editTravelers,
  setEditTravelers,
  editBudget,
  setEditBudget,
  editNotes,
  setEditNotes,
  editError,
  onClose,
  onSubmit,
}: EditTripModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-trip-title"
      onClick={onClose}
    >
      <form
        onSubmit={onSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
      >
        <h2 id="edit-trip-title" className="font-display text-xl font-bold text-slate-900">
          Edit Trip Details
        </h2>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="edit-title" className="block text-xs font-semibold text-slate-700">
              Trip Title
            </label>
            <input
              id="edit-title"
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="edit-start" className="block text-xs font-semibold text-slate-700">
                Start Date
              </label>
              <input
                id="edit-start"
                type="date"
                value={editStartDate}
                onChange={(e) => setEditStartDate(e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-xs text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="edit-end" className="block text-xs font-semibold text-slate-700">
                End Date
              </label>
              <input
                id="edit-end"
                type="date"
                value={editEndDate}
                min={editStartDate}
                onChange={(e) => setEditEndDate(e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-xs text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="edit-travelers"
                className="block text-xs font-semibold text-slate-700"
              >
                Travelers
              </label>
              <input
                id="edit-travelers"
                type="number"
                min={1}
                max={50}
                value={editTravelers}
                onChange={(e) => setEditTravelers(Math.max(1, Number(e.target.value) || 1))}
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="edit-budget" className="block text-xs font-semibold text-slate-700">
                Target Budget (₹)
              </label>
              <input
                id="edit-budget"
                type="number"
                min={1000}
                step={500}
                value={editBudget}
                onChange={(e) => setEditBudget(Math.max(1000, Number(e.target.value) || 1000))}
                className="mt-1 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums focus:border-sky-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="edit-notes" className="block text-xs font-semibold text-slate-700">
              Trip Notes
            </label>
            <textarea
              id="edit-notes"
              rows={3}
              value={editNotes}
              onChange={(e) => setEditNotes(e.target.value)}
              placeholder="Booking reminders, train numbers, or must-try places..."
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:bg-white focus:outline-none"
            />
          </div>

          {editError && (
            <p className="text-xs font-medium text-rose-700" role="alert">
              {editError}
            </p>
          )}
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-10 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="min-h-10 rounded-lg bg-sky-700 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-800"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
