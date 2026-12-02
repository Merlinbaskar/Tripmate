# TripMate — AI Travel Planner

**Plan Less. Explore More.**

TripMate is a full-stack AI-powered travel planning web application built with React, Tailwind CSS, Express, Google Gemini API, and Google Maps Platform. It helps travelers discover destinations across India and Tamil Nadu, generate structured day-by-day itineraries, manage packing checklists, calculate trip budgets dynamically, and chat with **TripMate AI**.

---

## Key Features

- **Home Page**: Quick trip search bar (destination, start/end dates, travelers), popular destinations showcase, trending travel routes, and workspace feature overview.
- **AI Trip Planner (`/planner`)**: Generates day-wise schedules (Morning, Afternoon, Evening) with places to visit, estimated INR expenses, local food recommendations, transport and stay suggestions, and travel tips via server-side Gemini API.
- **Destination Explorer (`/explore`)**: Searchable, filterable catalog covering Tamil Nadu tourist places, hill stations, beaches, historical sites, and adventure destinations, with interactive Google Maps attraction pins.
- **Smart Travel Checklist (`/checklist`)**: Six preparation categories (Documents, Clothing, Electronics, Medicines, Personal essentials, Travel accessories), custom items, quick packing packs, trip-specific lists, and live completion percentage tracking.
- **Travel Budget Calculator (`/budget`)**: Dynamic expense sliders and numeric inputs across six categories with real-time total cost, per-person budget, daily average, remaining budget status, SVG donut chart, and allocation bars.
- **My Trips Dashboard (`/trips`)**: LocalStorage-backed dashboard to view saved itineraries, edit trip details/notes, delete trips, and jump directly to each trip's checklist or budget calculator.
- **TripMate AI Assistant (`/assistant`)**: Conversational travel chatbot answering questions on destinations, itineraries, packing, budgets, attractions, and safety tips.

---

## Project Folder Structure

```text
tripmate/
├── index.html                    # HTML entry point & Google Fonts
├── server.ts                     # Express backend + Vite dev middleware
├── server/
│   └── gemini.ts                 # Server-side @google/genai client & prompts
├── src/
│   ├── main.tsx                  # React entrypoint & Maps quota listener
│   ├── App.tsx                   # Routes, layout shell, quota notice banner
│   ├── index.css                 # Tailwind CSS v4 & typography tokens
│   ├── types/
│   │   └── travel.ts             # Shared data interfaces
│   ├── data/
│   │   └── destinations.ts       # Curated India & Tamil Nadu destinations + sample trip
│   ├── utils/
│   │   └── storage.ts            # LocalStorage persistence helpers
│   ├── components/
│   │   ├── Navbar.tsx            # Top navigation bar
│   │   ├── Footer.tsx            # Site footer & terms links
│   │   ├── DestinationArtwork.tsx# Editorial photos & custom SVG poster fallbacks
│   │   ├── DestinationMap.tsx    # @vis.gl/react-google-maps + Places API (New)
│   │   └── ItineraryTimeline.tsx # Day-wise itinerary timeline UI
│   └── pages/
│       ├── HomePage.tsx
│       ├── PlannerPage.tsx
│       ├── ExplorePage.tsx
│       ├── ChecklistPage.tsx
│       ├── BudgetPage.tsx
│       ├── TripsDashboardPage.tsx
│       └── AssistantPage.tsx
├── .env.example                  # Environment variable template
├── package.json
└── README.md
```

---

## Installation & Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Fill in your keys inside `.env`:
   - `GEMINI_API_KEY`: Server-side Gemini API key (never exposed to browser bundles).
   - `VITE_GOOGLE_MAPS_API_KEY`: Optional Google Maps Platform browser key for interactive maps.

3. **Run in development mode**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production**
   ```bash
   npm run build
   npm start
   ```

---

## API Configuration Guide

### Gemini API (Server-Side)
- Obtain an API key from Google AI Studio or set `GEMINI_API_KEY` in **Settings > Secrets**.
- All Gemini requests run securely on the Express backend (`/api/itinerary` and `/api/chat`) using the official `@google/genai` SDK (`gemini-4-hydrogen`).

### Google Maps Platform (Optional)
1. Create or select a project in the [Google Cloud Console](https://console.cloud.google.com/?utm_campaign=gmp_mcp_codeassist_v1_aistudio).
2. Enable **Maps JavaScript API** and **Places API (New)**.
3. Create an API key and restrict it to your HTTP referrers and only the enabled APIs ([Add API key restrictions](https://docs.cloud.google.com/api-keys/docs/add-restrictions-api-keys)).
4. Set `VITE_GOOGLE_MAPS_API_KEY` in `.env` (or AI Studio Secrets).
5. If `VITE_GOOGLE_MAPS_API_KEY` is omitted, all other TripMate features continue working seamlessly with a clean fallback notice in map panels.
