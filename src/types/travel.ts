export type DestinationCategory =
  | 'Tamil Nadu'
  | 'Hill Stations'
  | 'Beaches'
  | 'Historical'
  | 'Adventure'
  | 'Popular India';

export type PosterMotif =
  | 'shore-temple'
  | 'gopuram'
  | 'coastal-bridge'
  | 'ocean-sunrise'
  | 'tea-hills'
  | 'river-valley'
  | 'boulder-heritage';

export interface Destination {
  id: string;
  name: string;
  state: string;
  categories: DestinationCategory[];
  image?: string;
  motif?: PosterMotif;
  shortDescription: string;
  overview: string;
  bestTime: string;
  estimatedBudget: string;
  estimatedBudgetValue: number;
  idealDuration: string;
  highlights: string[];
  mapSearchQuery: string;
}

export interface ActivitySlot {
  time: string;
  title: string;
  place: string;
  description: string;
  estimatedCost: number;
}

export interface ItineraryDay {
  dayNumber: number;
  date: string;
  theme: string;
  morning: ActivitySlot;
  afternoon: ActivitySlot;
  evening: ActivitySlot;
  foodRecommendations: string[];
  localTip: string;
}

export interface CostBreakdown {
  transport: number;
  accommodation: number;
  food: number;
  activities: number;
  shopping: number;
  other: number;
}

export interface TransportSuggestion {
  mode: string;
  details: string;
  estimatedCost: number;
}

export interface AccommodationSuggestion {
  name: string;
  tier: string;
  neighborhood: string;
  pricePerNight: number;
  note: string;
}

export interface GeneratedItinerary {
  title: string;
  summary: string;
  bestSeasonNote: string;
  estimatedTotalBudget: number;
  perPersonBudget: number;
  costBreakdown: CostBreakdown;
  days: ItineraryDay[];
  transportationSuggestions: TransportSuggestion[];
  accommodationSuggestions: AccommodationSuggestion[];
  travelTips: string[];
  packingHighlights: string[];
}

export interface SavedTrip {
  id: string;
  createdAt: string;
  destination: string;
  origin: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budget: number;
  tripType: string;
  transport: string;
  preferences: string;
  notes?: string;
  itinerary: GeneratedItinerary;
}

export type ChecklistCategory =
  | 'Documents'
  | 'Clothing'
  | 'Electronics'
  | 'Medicines'
  | 'Personal essentials'
  | 'Travel accessories';

export interface ChecklistItem {
  id: string;
  text: string;
  category: ChecklistCategory;
  completed: boolean;
  tripId: string; // 'general' or a SavedTrip.id
}

export interface BudgetState {
  tripId: string;
  targetBudget: number;
  travelers: number;
  days: number;
  costs: CostBreakdown;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}
