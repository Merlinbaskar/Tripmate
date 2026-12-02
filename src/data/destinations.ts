import type { ChecklistCategory, ChecklistItem, Destination, SavedTrip } from '../types/travel';

export const HERO_IMAGE = '/src/assets/images/hero_travel_vista_1796208344089.jpg';

export const DESTINATIONS: Destination[] = [
  {
    id: 'ooty',
    name: 'Ooty',
    state: 'Tamil Nadu',
    categories: ['Tamil Nadu', 'Hill Stations', 'Popular India'],
    image: '/src/assets/images/dest_ooty_nilgiris_1796208343274.jpg',
    shortDescription:
      'Misty Nilgiri tea estates, heritage mountain railway journeys, and cool botanical gardens.',
    overview:
      'Set high in the Blue Mountains of Tamil Nadu, Ooty pairs rolling emerald tea plantations with colonial-era gardens, pine-lined lakes, and the UNESCO-listed Nilgiri Mountain Railway.',
    bestTime: 'Oct – Jun',
    estimatedBudget: '₹12,000 – ₹18,000',
    estimatedBudgetValue: 15000,
    idealDuration: '3–4 days',
    highlights: [
      'Nilgiri Mountain Railway toy train from Coonoor',
      'Doddabetta Peak sunrise viewpoint',
      'Government Botanical Garden & Ooty Lake boating',
      'Pykara Waterfalls and Pine Forest trails',
    ],
    mapSearchQuery: 'Ooty, Tamil Nadu, India',
  },
  {
    id: 'kodaikanal',
    name: 'Kodaikanal',
    state: 'Tamil Nadu',
    categories: ['Tamil Nadu', 'Hill Stations'],
    image: '/src/assets/images/dest_kodaikanal_lake_1796208343946.jpg',
    shortDescription:
      'Cloud-wrapped pine valleys, star-shaped mountain lake cycling, and quiet shola forest walks.',
    overview:
      'Known as the Princess of Hill Stations, Kodaikanal sits along the Palani Hills with misty cliffside trails, fragrant eucalyptus groves, and crisp lakefront mornings.',
    bestTime: 'Sep – May',
    estimatedBudget: '₹11,000 – ₹16,000',
    estimatedBudgetValue: 13500,
    idealDuration: '3 days',
    highlights: [
      'Morning cycling loop around Kodaikanal Lake',
      'Coaker’s Walk cloud valley panorama',
      'Pillar Rocks, Pine Forest & Guna Caves',
      'Vattakanal cliffside cafes and Dolphin’s Nose trek',
    ],
    mapSearchQuery: 'Kodaikanal, Tamil Nadu, India',
  },
  {
    id: 'goa',
    name: 'Goa',
    state: 'Goa',
    categories: ['Popular India', 'Beaches'],
    image: '/src/assets/images/dest_goa_coast_1796208343256.jpg',
    shortDescription:
      'Sun-drenched Arabian Sea coves, Latin Quarter heritage lanes, and coastal Konkani cuisine.',
    overview:
      'From tranquil palm-fringed crescents in South Goa to centuries-old churches in Old Goa and lively coastal shacks in the north, Goa offers effortless coastal escapes year-round.',
    bestTime: 'Nov – Feb',
    estimatedBudget: '₹15,000 – ₹26,000',
    estimatedBudgetValue: 20000,
    idealDuration: '4–5 days',
    highlights: [
      'Palolem & Agonda golden beaches in South Goa',
      'Fontainhas Portuguese quarter walking tour',
      'Chapora & Aguada coastal forts at sunset',
      'Mandovi backwater kayaking & Konkani seafood',
    ],
    mapSearchQuery: 'Goa, India',
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    categories: ['Popular India', 'Historical'],
    image: '/src/assets/images/dest_jaipur_palace_1796208348112.jpg',
    shortDescription:
      'Hilltop Rajputana forts, rose-terracotta old city bazaars, and royal courtyard architecture.',
    overview:
      'Rajasthan’s capital blends grand hilltop fortresses like Amer and Nahargarh with vibrant textile markets, astronomical observatories, and classic Rajasthani hospitality.',
    bestTime: 'Oct – Mar',
    estimatedBudget: '₹14,000 – ₹24,000',
    estimatedBudgetValue: 18000,
    idealDuration: '3–4 days',
    highlights: [
      'Amer Fort ramparts & Maota Lake reflections',
      'Hawa Mahal & Jantar Mantar heritage walk',
      'Nahargarh Fort sunset overlook',
      'Johari Bazaar handicrafts & Dal Baati Churma',
    ],
    mapSearchQuery: 'Jaipur, Rajasthan, India',
  },
  {
    id: 'ladakh',
    name: 'Ladakh',
    state: 'Ladakh',
    categories: ['Popular India', 'Adventure'],
    image: '/src/assets/images/dest_ladakh_valley_1796208347194.jpg',
    shortDescription:
      'High-altitude sapphire lakes, dramatic Himalayan mountain passes, and hilltop monasteries.',
    overview:
      'A bucket-list trans-Himalayan expedition featuring stark mountain valleys, turquoise high-altitude lakes, ancient Tibetan Buddhist gompas, and unforgettable road journeys.',
    bestTime: 'May – Sep',
    estimatedBudget: '₹28,000 – ₹45,000',
    estimatedBudgetValue: 35000,
    idealDuration: '6–7 days',
    highlights: [
      'Pangong Tso lakeside sunrise',
      'Nubra Valley sand dunes via Khardung La',
      'Thiksey & Hemis hilltop monasteries',
      'Leh Old Town market & Ladakhi thukpa',
    ],
    mapSearchQuery: 'Leh Ladakh, India',
  },
  {
    id: 'mahabalipuram',
    name: 'Mahabalipuram',
    state: 'Tamil Nadu',
    categories: ['Tamil Nadu', 'Historical', 'Beaches'],
    image: '/src/assets/images/dest_mahabalipuram_temple_1796210176782.jpg',
    motif: 'shore-temple',
    shortDescription:
      'UNESCO rock-cut Pallava shore temples, granite monoliths, and Bay of Bengal surf breaks.',
    overview:
      'An ancient 7th-century port town along the Coromandel Coast where sculpted stone temples meet crashing coastal waves and relaxed beachfront cafes.',
    bestTime: 'Nov – Feb',
    estimatedBudget: '₹7,000 – ₹12,000',
    estimatedBudgetValue: 9500,
    idealDuration: '2 days',
    highlights: [
      'Shore Temple overlooking the Bay of Bengal',
      'Pancha Rathas monolithic stone chariots',
      'Arjuna’s Penance & Krishna’s Butterball',
      'Coastal East Coast Road sunrise drive',
    ],
    mapSearchQuery: 'Mahabalipuram, Tamil Nadu, India',
  },
  {
    id: 'madurai',
    name: 'Madurai',
    state: 'Tamil Nadu',
    categories: ['Tamil Nadu', 'Historical'],
    image: '/src/assets/images/dest_madurai_meenakshi_1796210178071.jpg',
    motif: 'gopuram',
    shortDescription:
      'Towering sculpted temple gopurams, vibrant flower markets, and legendary South Indian street food.',
    overview:
      'One of India’s oldest continuously inhabited cities, Madurai pulses with classical Tamil architecture, evening temple rituals, jasmine-scented streets, and iconic culinary stops.',
    bestTime: 'Oct – Mar',
    estimatedBudget: '₹8,000 – ₹14,000',
    estimatedBudgetValue: 10500,
    idealDuration: '2–3 days',
    highlights: [
      'Meenakshi Amman Temple intricate gopurams',
      'Thirumalai Nayakkar Mahal colonnade',
      'Morning Madurai flower market stroll',
      'Authentic Jigarthanda and kari dosa tasting',
    ],
    mapSearchQuery: 'Madurai, Tamil Nadu, India',
  },
  {
    id: 'rameswaram',
    name: 'Rameswaram',
    state: 'Tamil Nadu',
    categories: ['Tamil Nadu', 'Beaches', 'Historical'],
    image: '/src/assets/images/dest_rameswaram_coast_1796210178024.jpg',
    motif: 'coastal-bridge',
    shortDescription:
      'Turquoise coral bays, the iconic sea bridge across Pamban Strait, and serene coastal shrines.',
    overview:
      'Situated on Pamban Island, Rameswaram offers sweeping ocean panoramas at Dhanushkodi, pillared temple corridors, and calm shallow bays ideal for slow coastal travel.',
    bestTime: 'Oct – Apr',
    estimatedBudget: '₹9,000 – ₹15,000',
    estimatedBudgetValue: 12000,
    idealDuration: '2–3 days',
    highlights: [
      'Dhanushkodi ocean peninsula scenic drive',
      'Ramanathaswamy Temple carved corridors',
      'Pamban sea bridge panoramic views',
      'APJ Abdul Kalam Memorial & Agnitheertham',
    ],
    mapSearchQuery: 'Rameswaram, Tamil Nadu, India',
  },
  {
    id: 'kanyakumari',
    name: 'Kanyakumari',
    state: 'Tamil Nadu',
    categories: ['Tamil Nadu', 'Beaches'],
    image: '/src/assets/images/dest_kanyakumari_sunrise_1796210180304.jpg',
    motif: 'ocean-sunrise',
    shortDescription:
      'India’s southern ocean tip where three seas converge beneath dramatic sunrise and sunset skies.',
    overview:
      'Perched at the confluence of the Arabian Sea, Indian Ocean, and Bay of Bengal, Kanyakumari pairs ferry rides to rocky sea memorials with tranquil coastal viewpoints.',
    bestTime: 'Oct – Mar',
    estimatedBudget: '₹8,500 – ₹13,500',
    estimatedBudgetValue: 11000,
    idealDuration: '2 days',
    highlights: [
      'Vivekananda Rock Memorial ferry crossing',
      'Thiruvalluvar Statue coastal panorama',
      'Sunrise and sunset over Triveni Sangam',
      'Padmanabhapuram wooden palace day trip',
    ],
    mapSearchQuery: 'Kanyakumari, Tamil Nadu, India',
  },
  {
    id: 'munnar',
    name: 'Munnar',
    state: 'Kerala',
    categories: ['Popular India', 'Hill Stations'],
    image: '/src/assets/images/hero_travel_vista_1796208344089.jpg',
    motif: 'tea-hills',
    shortDescription:
      'Velvet green Western Ghats tea valleys, Eravikulam high meadows, and spice-scented estates.',
    overview:
      'Sweeping cloud forests and manicured emerald hills make Munnar a peaceful South Indian sanctuary for tea tasting, waterfall drives, and sunrise ridge hikes.',
    bestTime: 'Sep – Mar',
    estimatedBudget: '₹12,000 – ₹20,000',
    estimatedBudgetValue: 16000,
    idealDuration: '3 days',
    highlights: [
      'Kolukkumalai sunrise tea estate jeep trail',
      'Eravikulam National Park mountain ridges',
      'Mattupetty Dam & Top Station viewpoints',
      'Tea Museum tasting and cardamom spice farms',
    ],
    mapSearchQuery: 'Munnar, Kerala, India',
  },
  {
    id: 'rishikesh',
    name: 'Rishikesh',
    state: 'Uttarakhand',
    categories: ['Popular India', 'Adventure'],
    image: '/src/assets/images/dest_rishikesh_ganga_1796210179640.jpg',
    motif: 'river-valley',
    shortDescription:
      'Emerald Himalayan river rapids, forested cliffside trails, suspension bridges, and serene ghats.',
    overview:
      'Set where the Ganges emerges from the Himalayan foothills, Rishikesh balances white-water rafting and forest bungee adventures with riverside cafes and twilight aarti.',
    bestTime: 'Sep – Apr',
    estimatedBudget: '₹10,000 – ₹17,000',
    estimatedBudgetValue: 13000,
    idealDuration: '3 days',
    highlights: [
      'Shivpuri to Rishikesh white-water river rafting',
      'Triveni Ghat evening lamp ceremony',
      'Neer Garh waterfall hike & Tapovan cafes',
      'Beatles Ashram art ruins & yoga sessions',
    ],
    mapSearchQuery: 'Rishikesh, Uttarakhand, India',
  },
  {
    id: 'hampi',
    name: 'Hampi',
    state: 'Karnataka',
    categories: ['Popular India', 'Historical', 'Adventure'],
    image: '/src/assets/images/dest_hampi_ruins_1796210180671.jpg',
    motif: 'boulder-heritage',
    shortDescription:
      'Surreal granite boulder valleys dotted with 14th-century Vijayanagara stone chariots and ruins.',
    overview:
      'A UNESCO World Heritage landscape where dramatic orange-gold granite boulders frame ancient royal enclosures, coracle river rides, and panoramic hilltop sunsets.',
    bestTime: 'Oct – Feb',
    estimatedBudget: '₹10,000 – ₹16,000',
    estimatedBudgetValue: 13000,
    idealDuration: '3 days',
    highlights: [
      'Vittala Temple iconic stone chariot',
      'Matanga Hill sunrise above ancient ruins',
      'Tungabhadra coracle boat crossing',
      'Virupaksha Temple & Royal Enclosure cycling loop',
    ],
    mapSearchQuery: 'Hampi, Karnataka, India',
  },
];

export const TRENDING_EXPERIENCES = [
  {
    index: '01.',
    title: 'Nilgiri Heritage Rail & Tea Estate Trail',
    location: 'Ooty & Coonoor, Tamil Nadu',
    duration: '3 Days',
    budget: 'From ₹12,500',
    tripType: 'Couple',
    transport: 'Train',
    destination: 'Ooty, Tamil Nadu',
    preferences: 'Heritage mountain train, misty tea estates, scenic viewpoints, calm cafes',
  },
  {
    index: '02.',
    title: 'Coromandel Coast Temple & Sea Drive',
    location: 'Mahabalipuram to Rameswaram',
    duration: '4 Days',
    budget: 'From ₹14,000',
    tripType: 'Family',
    transport: 'Car / Road Trip',
    destination: 'Mahabalipuram & Rameswaram, Tamil Nadu',
    preferences: 'UNESCO shore temples, coastal drives, Dhanushkodi views, authentic Tamil cuisine',
  },
  {
    index: '03.',
    title: 'Trans-Himalayan High Passes & Pangong Lake',
    location: 'Leh, Nubra & Pangong, Ladakh',
    duration: '6 Days',
    budget: 'From ₹32,000',
    tripType: 'Adventure',
    transport: 'Flight',
    destination: 'Leh Ladakh',
    preferences: 'High-altitude lakes, monastery visits, mountain passes, acclimatization pacing',
  },
  {
    index: '04.',
    title: 'South Goa Slow Beach & Fontainhas Walk',
    location: 'Palolem, Agonda & Panaji, Goa',
    duration: '4 Days',
    budget: 'From ₹18,000',
    tripType: 'Friends',
    transport: 'Flight',
    destination: 'South Goa',
    preferences: 'Quiet beaches, kayaking, Portuguese heritage lanes, Konkani seafood shacks',
  },
];

export const CHECKLIST_CATEGORIES: ChecklistCategory[] = [
  'Documents',
  'Clothing',
  'Electronics',
  'Medicines',
  'Personal essentials',
  'Travel accessories',
];

export const DEFAULT_CHECKLIST_SEED: Omit<ChecklistItem, 'id' | 'tripId'>[] = [
  { text: 'Government photo ID (Aadhaar / Passport / Driving License)', category: 'Documents', completed: false },
  { text: 'Flight, train, or bus booking confirmations (digital & printed)', category: 'Documents', completed: false },
  { text: 'Hotel reservation vouchers & emergency contacts', category: 'Documents', completed: false },
  { text: 'Breathable daytime outfits & comfortable walking shoes', category: 'Clothing', completed: false },
  { text: 'Light windbreaker or sweater for cool evenings', category: 'Clothing', completed: false },
  { text: 'Sleepwear, extra socks, and quick-dry travel towel', category: 'Clothing', completed: false },
  { text: 'Smartphone charger, USB cable & 10,000mAh power bank', category: 'Electronics', completed: false },
  { text: 'Universal travel adapter & earphones', category: 'Electronics', completed: false },
  { text: 'Personal prescription medicines & motion-sickness tablets', category: 'Medicines', completed: false },
  { text: 'Basic first-aid kit (bandages, antiseptic wipes, ORS)', category: 'Medicines', completed: false },
  { text: 'Sunscreen SPF 50+, lip balm & travel toiletries pouch', category: 'Personal essentials', completed: false },
  { text: 'Refillable water bottle, sunglasses & compact daypack', category: 'Travel accessories', completed: false },
];

export const SAMPLE_OOTY_TRIP: SavedTrip = {
  id: 'sample-ooty-nilgiris',
  createdAt: '2026-12-01T09:00:00.000Z',
  destination: 'Ooty, Tamil Nadu',
  origin: 'Chennai',
  startDate: '2026-12-18',
  endDate: '2026-12-20',
  travelers: 2,
  budget: 18000,
  tripType: 'Couple',
  transport: 'Train',
  preferences: 'Misty tea gardens, Nilgiri toy train, local South Indian food, peaceful scenic stops',
  notes: 'Book Nilgiri Mountain Railway seats 2 weeks ahead for window views.',
  itinerary: {
    title: '3-Day Misty Nilgiris & Ooty Tea Trail',
    summary:
      'A crisp mountain escape through Tamil Nadu’s Blue Mountains featuring the heritage toy train, panoramic ridges at Doddabetta, lakeside strolls, and freshly brewed Nilgiri tea.',
    bestSeasonNote:
      'December brings clear sunlit mornings (10°C–20°C) and brisk misty evenings—pack a warm layered jacket.',
    estimatedTotalBudget: 16800,
    perPersonBudget: 8400,
    costBreakdown: {
      transport: 4200,
      accommodation: 6400,
      food: 3000,
      activities: 1600,
      shopping: 1100,
      other: 500,
    },
    days: [
      {
        dayNumber: 1,
        date: '2026-12-18',
        theme: 'Toy Train Arrival & Colonial Gardens',
        morning: {
          time: '08:00 AM – 12:30 PM',
          title: 'Nilgiri Mountain Railway Scenic Ascent',
          place: 'Mettupalayam to Ooty Station',
          description:
            'Board the UNESCO heritage blue-and-cream mountain train winding across stone viaducts, eucalyptus slopes, and misty tunnels into Ooty.',
          estimatedCost: 1100,
        },
        afternoon: {
          time: '02:00 PM – 04:30 PM',
          title: 'Botanical Terraces & Fossil Tree Walk',
          place: 'Government Botanical Garden',
          description:
            'Explore manicured Italian flower beds, glasshouse orchids, and ancient fern groves spread across 55 hillside acres.',
          estimatedCost: 300,
        },
        evening: {
          time: '05:00 PM – 07:30 PM',
          title: 'Lakeside Twilight & Handmade Chocolates',
          place: 'Ooty Lake & Charing Cross',
          description:
            'Enjoy a quiet rowboat session before browsing Charing Cross bakeries for freshly made dark fudge and Nilgiri aromatic oils.',
          estimatedCost: 600,
        },
        foodRecommendations: [
          'Ghee roast dosa & filter coffee near Charing Cross',
          'Hot varkey biscuits with Nilgiri orthodox tea',
          'Warm pepper rasam & South Indian thali dinner',
        ],
        localTip: 'Sit on the right side of the toy train climbing up from Mettupalayam for uninterrupted valley vistas.',
      },
      {
        dayNumber: 2,
        date: '2026-12-19',
        theme: 'High Peaks, Tea Factories & Pine Valleys',
        morning: {
          time: '07:30 AM – 11:00 AM',
          title: 'Sunrise Over the Blue Mountains',
          place: 'Doddabetta Peak & Tea Factory',
          description:
            'Reach the highest point in the Nilgiris before midday clouds roll in, then tour a working tea factory to watch leaf processing.',
          estimatedCost: 500,
        },
        afternoon: {
          time: '01:00 PM – 04:30 PM',
          title: 'Pine Forest Ridge & Pykara Falls',
          place: 'Pykara Lake & Waterfalls',
          description:
            'Drive along the scenic Mysore road through rolling meadows and tall pine woodlands down to the cascading Pykara River.',
          estimatedCost: 850,
        },
        evening: {
          time: '05:30 PM – 08:00 PM',
          title: 'Rose Garden Sunset & Cozy Cafe',
          place: 'Government Rose Garden',
          description:
            'Wander terraced rose beds catching golden hillside light before settling into a warm fireplace cafe for soup and fresh bakes.',
          estimatedCost: 700,
        },
        foodRecommendations: [
          'Freshly brewed Nilgiri silver-tip tea tasting',
          'Wood-fired flatbreads & soup at a hillside cafe',
          'Homemade Ooty almond chocolate truffles',
        ],
        localTip: 'Hire a local cab for the Pykara-Wenlock Downs loop early morning to catch mist hovering over the grasslands.',
      },
      {
        dayNumber: 3,
        date: '2026-12-20',
        theme: 'Coonoor Valley Views & Departure',
        morning: {
          time: '08:30 AM – 12:00 PM',
          title: 'Coonoor Tea Estates & Dolphin’s Nose',
          place: 'Sim’s Park & Dolphin’s Nose, Coonoor',
          description:
            'Head 20 km down to quieter Coonoor for sweeping canyon views of Catherine Falls and a shaded walk through Sim’s Park.',
          estimatedCost: 900,
        },
        afternoon: {
          time: '01:00 PM – 03:30 PM',
          title: 'Estate Lunch & Spice Shopping',
          place: 'Bedford Circle, Coonoor',
          description:
            'Enjoy a relaxed Nilgiri estate lunch and pick up whole cardamom, eucalyptus balm, and single-origin loose-leaf tea.',
          estimatedCost: 1100,
        },
        evening: {
          time: '04:30 PM – 08:00 PM',
          title: 'Return Descent to Coimbatore / Mettupalayam',
          place: 'Coimbatore Junction',
          description:
            'Descend the scenic hairpin bends in late afternoon light to connect with your overnight return train.',
          estimatedCost: 1200,
        },
        foodRecommendations: [
          'Estate-style chicken or vegetable pepper fry with parotta',
          'Fresh strawberry cream from roadside Nilgiri stalls',
        ],
        localTip: 'Leave Coonoor at least 3.5 hours before your train departure from Coimbatore to allow buffer for ghat road traffic.',
      },
    ],
    transportationSuggestions: [
      {
        mode: 'Overnight Express + Mountain Rail',
        details: 'Nilagiri Express from Chennai to Mettupalayam, connecting to the heritage morning toy train up to Ooty.',
        estimatedCost: 2400,
      },
      {
        mode: 'Local Sightseeing Cab',
        details: 'Pre-booked full-day sedan for Pykara, Wenlock Downs, and Coonoor viewpoints.',
        estimatedCost: 1800,
      },
    ],
    accommodationSuggestions: [
      {
        name: 'Fernhill Heritage Cottage',
        tier: 'Mid-range',
        neighborhood: 'Fern Hill, Ooty',
        pricePerNight: 3200,
        note: 'Quiet hillside views away from town center traffic with warm garden seating.',
      },
      {
        name: 'Coonoor Tea View Homestay',
        tier: 'Budget',
        neighborhood: 'Upper Coonoor',
        pricePerNight: 2100,
        note: 'Home-cooked Tamil breakfast and direct walking access to tea slopes.',
      },
    ],
    travelTips: [
      'Carry a warm fleece and windproof layer—temperatures drop sharply after 5:30 PM.',
      'Plastic single-use water bottles are banned in the Nilgiris; carry a reusable steel bottle.',
      'Pre-book Nilgiri Mountain Railway tickets early through IRCTC.',
    ],
    packingHighlights: [
      'Warm fleece jacket & light rain shell',
      'Grippy walking shoes for misty viewpoints',
      'Reusable stainless-steel water bottle',
      'Motion-sickness tablets for the 36 hairpin bends',
    ],
  },
};
