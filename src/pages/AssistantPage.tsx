import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Loader2, Send, Trash2 } from 'lucide-react';
import type { ChatMessage } from '../types/travel';
import { loadChatHistory, saveChatHistory } from '../utils/storage';

const STARTER_PROMPTS = [
  'Suggest a 3-day Tamil Nadu hill station route for Ooty and Coonoor',
  'What should I pack for a monsoon trip to Munnar?',
  'Estimate a realistic 4-day budget for 2 people visiting Jaipur',
  'Share essential safety tips for a first-time solo trip to Ladakh',
];

function FormattedMessageText({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;
        const isBullet = line.startsWith('- ') || line.startsWith('* ');
        const cleanLine = isBullet ? line.slice(2) : line.replace(/^#{1,3}\s+/, '');
        const isHeading = rawLine.trim().startsWith('#');
        // Render bold **segment** cleanly without raw HTML injection
        const parts = cleanLine.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p
            key={idx}
            className={`${isHeading ? 'pt-1 font-display font-semibold text-slate-900' : ''} ${
              isBullet ? 'pl-3' : ''
            }`}
          >
            {isBullet && <span className="mr-1.5 text-sky-700">•</span>}
            {parts.map((part, pIdx) =>
              part.startsWith('**') && part.endsWith('**') ? (
                <strong key={pIdx} className="font-semibold">
                  {part.slice(2, -2)}
                </strong>
              ) : (
                <span key={pIdx}>{part}</span>
              )
            )}
          </p>
        );
      })}
    </div>
  );
}

export function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadChatHistory());
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    const cleaned = text.trim();
    if (!cleaned || loading) return;

    setError(null);
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: cleaned,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    saveChatHistory(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        throw new Error(data.error || 'Could not reach TripMate AI. Please try again.');
      }

      const aiMessage: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      const updated = [...nextHistory, aiMessage];
      setMessages(updated);
      saveChatHistory(updated);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Network error while contacting TripMate AI. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClear = () => {
    setMessages([]);
    saveChatHistory([]);
    setError(null);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold text-emerald-700">AI Travel Assistant</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            TripMate AI
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Ask about destinations, custom routes, packing lists, INR budgets, tourist attractions,
            and travel safety tips.
          </p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex min-h-9 items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap sm:self-end"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear Chat</span>
          </button>
        )}
      </div>

      {/* Chat Workspace Container */}
      <div className="mt-6 flex min-h-[540px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
          {messages.length === 0 ? (
            <div className="py-6">
              <p className="font-display text-base font-semibold text-slate-900">
                How can TripMate AI help with your next journey?
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Choose a prompt below or type any travel question to begin.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-sm text-slate-800 transition-colors hover:border-sky-600 hover:bg-sky-50/50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 sm:max-w-[78%] ${
                      isUser
                        ? 'bg-sky-700 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-800'
                    }`}
                  >
                    {isUser ? (
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      <FormattedMessageText text={msg.text} />
                    )}
                  </div>
                  <span className="mt-1 px-1 font-mono text-[11px] text-slate-400 tabular-nums">
                    {isUser ? 'You' : 'TripMate AI'} · {msg.timestamp}
                  </span>
                </div>
              );
            })
          )}

          {loading && (
            <div className="flex items-start">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-medium text-slate-600">
                <Loader2 className="h-4 w-4 animate-spin text-sky-700" aria-hidden="true" />
                <span>TripMate AI is thinking…</span>
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
            >
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Message Input Bar */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-slate-200 bg-slate-50/80 p-3 sm:p-4"
        >
          <div className="flex items-center gap-2.5">
            <label htmlFor="assistant-input" className="sr-only">
              Ask TripMate AI a travel question
            </label>
            <input
              id="assistant-input"
              type="text"
              value={input}
              disabled={loading}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about destinations, itineraries, packing, budgets, or safety..."
              className="h-11 flex-1 rounded-lg border border-slate-200 bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-sky-700 px-4 text-sm font-semibold text-white transition-colors hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
