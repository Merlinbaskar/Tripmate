import { GoogleGenAI, Type } from '@google/genai';

const MODEL_NAME = 'gemini-4-hydrogen';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured. Please check your API key in Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export interface ItineraryRequestInput {
  destination: string;
  origin: string;
  startDate: string;
  endDate: string;
  travelers: number;
  budget: number;
  tripType: string;
  transport: string;
  preferences: string;
}

export interface ChatHistoryMessage {
  role: 'user' | 'model';
  text: string;
}

const itineraryResponseSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: 'Concise, memorable itinerary title' },
    summary: { type: Type.STRING, description: 'Two to three sentence overview of the trip experience' },
    bestSeasonNote: { type: Type.STRING, description: 'Brief seasonal weather and timing guidance for these dates' },
    estimatedTotalBudget: { type: Type.NUMBER, description: 'Estimated total trip cost in INR for all travelers' },
    perPersonBudget: { type: Type.NUMBER, description: 'Estimated cost per traveler in INR' },
    costBreakdown: {
      type: Type.OBJECT,
      properties: {
        transport: { type: Type.NUMBER },
        accommodation: { type: Type.NUMBER },
        food: { type: Type.NUMBER },
        activities: { type: Type.NUMBER },
        shopping: { type: Type.NUMBER },
        other: { type: Type.NUMBER },
      },
      required: ['transport', 'accommodation', 'food', 'activities', 'shopping', 'other'],
    },
    days: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          dayNumber: { type: Type.INTEGER },
          date: { type: Type.STRING, description: 'Formatted date e.g. 2026-12-10 or Day 1' },
          theme: { type: Type.STRING, description: 'Short daily theme headline' },
          morning: {
            type: Type.OBJECT,
            properties: {
              time: { type: Type.STRING },
              title: { type: Type.STRING },
              place: { type: Type.STRING },
              description: { type: Type.STRING },
              estimatedCost: { type: Type.NUMBER },
            },
            required: ['time', 'title', 'place', 'description', 'estimatedCost'],
          },
          afternoon: {
            type: Type.OBJECT,
            properties: {
              time: { type: Type.STRING },
              title: { type: Type.STRING },
              place: { type: Type.STRING },
              description: { type: Type.STRING },
              estimatedCost: { type: Type.NUMBER },
            },
            required: ['time', 'title', 'place', 'description', 'estimatedCost'],
          },
          evening: {
            type: Type.OBJECT,
            properties: {
              time: { type: Type.STRING },
              title: { type: Type.STRING },
              place: { type: Type.STRING },
              description: { type: Type.STRING },
              estimatedCost: { type: Type.NUMBER },
            },
            required: ['time', 'title', 'place', 'description', 'estimatedCost'],
          },
          foodRecommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: '2 to 3 local dishes or dining spots for this day',
          },
          localTip: { type: Type.STRING, description: 'One actionable local tip for this day' },
        },
        required: [
          'dayNumber',
          'date',
          'theme',
          'morning',
          'afternoon',
          'evening',
          'foodRecommendations',
          'localTip',
        ],
      },
    },
    transportationSuggestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          mode: { type: Type.STRING },
          details: { type: Type.STRING },
          estimatedCost: { type: Type.NUMBER },
        },
        required: ['mode', 'details', 'estimatedCost'],
      },
    },
    accommodationSuggestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          tier: { type: Type.STRING, description: 'Budget, Mid-range, or Boutique/Premium' },
          neighborhood: { type: Type.STRING },
          pricePerNight: { type: Type.NUMBER },
          note: { type: Type.STRING },
        },
        required: ['name', 'tier', 'neighborhood', 'pricePerNight', 'note'],
      },
    },
    travelTips: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    packingHighlights: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: [
    'title',
    'summary',
    'bestSeasonNote',
    'estimatedTotalBudget',
    'perPersonBudget',
    'costBreakdown',
    'days',
    'transportationSuggestions',
    'accommodationSuggestions',
    'travelTips',
    'packingHighlights',
  ],
};

function computeDayCount(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return 3;
  }
  const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, Math.min(diffDays, 10));
}

export async function generateTripItinerary(input: ItineraryRequestInput) {
  const ai = getGeminiClient();
  const numDays = computeDayCount(input.startDate, input.endDate);

  const prompt = `Create a detailed, realistic ${numDays}-day travel itinerary in JSON format.

Trip parameters:
- Destination: ${input.destination}
- Starting location: ${input.origin || 'Not specified'}
- Travel dates: ${input.startDate} to ${input.endDate} (${numDays} days)
- Travelers: ${input.travelers}
- Target total budget: INR ${input.budget} (all costs should be realistic estimates in Indian Rupees / INR, staying reasonably aligned with the target budget)
- Trip type: ${input.tripType}
- Preferred transportation: ${input.transport}
- Traveler preferences & interests: ${input.preferences || 'Balanced sightseeing, local culture, and authentic food'}

Requirements:
- Provide exactly ${numDays} day entries with realistic Morning, Afternoon, and Evening schedules.
- Mention well-known attractions, scenic viewpoints, cultural highlights, and authentic local food dishes.
- Make sure costBreakdown sums reasonably close to estimatedTotalBudget, and perPersonBudget equals estimatedTotalBudget divided by ${input.travelers}.
- Keep descriptions crisp, helpful, practical, and free of filler.`;

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: prompt,
    config: {
      systemInstruction:
        'You are TripMate, a seasoned travel planner specializing in India, Tamil Nadu, and global destinations. Return accurate, practical, well-paced itineraries with realistic INR cost estimates.',
      responseMimeType: 'application/json',
      responseSchema: itineraryResponseSchema,
    },
  });

  const rawText = (response.text ?? '').trim();
  if (!rawText) {
    throw new Error('The AI planner returned an empty response. Please try again.');
  }

  return JSON.parse(rawText);
}

export async function generateAssistantReply(messages: ChatHistoryMessage[]): Promise<string> {
  const ai = getGeminiClient();
  const sanitized = messages.slice(-14).map((m) => ({
    role: m.role,
    parts: [{ text: m.text }],
  }));

  const response = await ai.models.generateContent({
    model: MODEL_NAME,
    contents: sanitized,
    config: {
      systemInstruction:
        'You are TripMate AI, a friendly, concise, and practical travel assistant built into the TripMate travel planning app. Help users with travel destinations (especially India, Tamil Nadu, hill stations, beaches, heritage sites, and international trips), itinerary ideas, packing lists, realistic INR budget breakdowns, tourist attractions, local food, and travel safety tips. Structure longer answers with short headings or concise bullet points so they are effortless to scan. Keep replies practical and directly actionable.',
    },
  });

  const text = (response.text ?? '').trim();
  if (!text) {
    throw new Error('No response generated. Please try asking again.');
  }
  return text;
}
