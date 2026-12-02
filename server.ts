import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  generateAssistantReply,
  generateTripItinerary,
  type ChatHistoryMessage,
  type ItineraryRequestInput,
} from './server/gemini.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function formatApiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();

  if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('not configured')) {
    return {
      status: 403,
      message:
        'Gemini API key is missing or invalid. Please check your key in Settings > Secrets.',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('429') || lower.includes('quota')) {
    return {
      status: 429,
      message:
        'Gemini API quota limit reached. Please wait a moment or check your API billing tier in Settings > Secrets.',
    };
  }
  if (lower.includes('404') || lower.includes('not_found')) {
    return {
      status: 404,
      message: 'Requested AI model could not be reached. Please try again shortly.',
    };
  }
  return {
    status: 500,
    message: raw || 'Something went wrong while contacting TripMate AI. Please try again.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/itinerary', async (req, res) => {
    try {
      const body = req.body as Partial<ItineraryRequestInput>;
      const destination = typeof body.destination === 'string' ? body.destination.trim() : '';
      const origin = typeof body.origin === 'string' ? body.origin.trim() : '';
      const startDate = typeof body.startDate === 'string' ? body.startDate.trim() : '';
      const endDate = typeof body.endDate === 'string' ? body.endDate.trim() : '';
      const travelers = Number(body.travelers);
      const budget = Number(body.budget);
      const tripType = typeof body.tripType === 'string' ? body.tripType.trim() : 'Friends';
      const transport = typeof body.transport === 'string' ? body.transport.trim() : 'Train';
      const preferences = typeof body.preferences === 'string' ? body.preferences.trim() : '';

      if (!destination || destination.length < 2) {
        res.status(400).json({ error: 'Please enter a valid destination.' });
        return;
      }
      if (!startDate || !endDate) {
        res.status(400).json({ error: 'Please select both start and end travel dates.' });
        return;
      }
      if (new Date(endDate) < new Date(startDate)) {
        res.status(400).json({ error: 'End date must be on or after the start date.' });
        return;
      }
      if (!Number.isFinite(travelers) || travelers < 1 || travelers > 50) {
        res.status(400).json({ error: 'Number of travelers must be between 1 and 50.' });
        return;
      }
      if (!Number.isFinite(budget) || budget < 1000) {
        res.status(400).json({ error: 'Please enter a realistic budget (at least INR 1,000).' });
        return;
      }

      const itinerary = await generateTripItinerary({
        destination,
        origin,
        startDate,
        endDate,
        travelers,
        budget,
        tripType,
        transport,
        preferences,
      });

      res.json({ itinerary });
    } catch (err) {
      console.error('Error generating itinerary:', err);
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/chat', async (req, res) => {
    try {
      const body = req.body as { messages?: unknown };
      if (!Array.isArray(body.messages) || body.messages.length === 0) {
        res.status(400).json({ error: 'Please enter a message to ask TripMate AI.' });
        return;
      }

      const messages: ChatHistoryMessage[] = body.messages
        .filter(
          (m): m is ChatHistoryMessage =>
            typeof m === 'object' &&
            m !== null &&
            ((m as ChatHistoryMessage).role === 'user' || (m as ChatHistoryMessage).role === 'model') &&
            typeof (m as ChatHistoryMessage).text === 'string' &&
            (m as ChatHistoryMessage).text.trim().length > 0
        )
        .map((m) => ({ role: m.role, text: m.text.trim() }));

      if (messages.length === 0) {
        res.status(400).json({ error: 'Message content cannot be empty.' });
        return;
      }

      const reply = await generateAssistantReply(messages);
      res.json({ reply });
    } catch (err) {
      console.error('Error in TripMate AI chat:', err);
      const { status, message } = formatApiError(err);
      res.status(status).json({ error: message });
    }
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TripMate server running on http://localhost:${PORT}`);
  });
}

startServer();
