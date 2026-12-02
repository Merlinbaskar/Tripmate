import { DEFAULT_CHECKLIST_SEED } from '../data/destinations';
import type { BudgetState, ChatMessage, ChecklistItem, SavedTrip } from '../types/travel';

const TRIPS_KEY = 'tripmate_saved_trips_v1';
const CHECKLIST_KEY = 'tripmate_checklist_v1';
const BUDGET_KEY = 'tripmate_budget_v1';
const CHAT_KEY = 'tripmate_chat_v1';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadSavedTrips(): SavedTrip[] {
  return safeParse<SavedTrip[]>(localStorage.getItem(TRIPS_KEY), []);
}

export function saveTrips(trips: SavedTrip[]): void {
  localStorage.setItem(TRIPS_KEY, JSON.stringify(trips));
}

export function addSavedTrip(trip: SavedTrip): SavedTrip[] {
  const existing = loadSavedTrips();
  const filtered = existing.filter((t) => t.id !== trip.id);
  const updated = [trip, ...filtered];
  saveTrips(updated);
  return updated;
}

export function updateSavedTrip(updatedTrip: SavedTrip): SavedTrip[] {
  const existing = loadSavedTrips();
  const updated = existing.map((t) => (t.id === updatedTrip.id ? updatedTrip : t));
  saveTrips(updated);
  return updated;
}

export function deleteSavedTrip(tripId: string): SavedTrip[] {
  const existing = loadSavedTrips();
  const updated = existing.filter((t) => t.id !== tripId);
  saveTrips(updated);
  return updated;
}

export function loadChecklistItems(): ChecklistItem[] {
  const raw = localStorage.getItem(CHECKLIST_KEY);
  if (!raw) {
    const seeded: ChecklistItem[] = DEFAULT_CHECKLIST_SEED.map((item, idx) => ({
      ...item,
      id: `seed-${idx + 1}`,
      tripId: 'general',
    }));
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(seeded));
    return seeded;
  }
  return safeParse<ChecklistItem[]>(raw, []);
}

export function saveChecklistItems(items: ChecklistItem[]): void {
  localStorage.setItem(CHECKLIST_KEY, JSON.stringify(items));
}

export function loadBudgetState(): BudgetState {
  const fallback: BudgetState = {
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
  };
  return safeParse<BudgetState>(localStorage.getItem(BUDGET_KEY), fallback);
}

export function saveBudgetState(state: BudgetState): void {
  localStorage.setItem(BUDGET_KEY, JSON.stringify(state));
}

export function loadChatHistory(): ChatMessage[] {
  return safeParse<ChatMessage[]>(localStorage.getItem(CHAT_KEY), []);
}

export function saveChatHistory(messages: ChatMessage[]): void {
  localStorage.setItem(CHAT_KEY, JSON.stringify(messages.slice(-40)));
}

export function formatINR(amount: number): string {
  const rounded = Math.round(Number.isFinite(amount) ? amount : 0);
  return `₹${rounded.toLocaleString('en-IN')}`;
}
