import React, { useEffect, useRef, useState } from 'react';
import { Send, Bot, User, Sparkles, Code2, Trash2, AlertTriangle } from 'lucide-react';
import { useAeroNexus } from '../context/AeroNexusContext';
import { generateChatbotReply } from '../utils/aiEngines';
import { DemoDisclaimer, PageHeader } from '../components/UIPrimitives';

const QUICK_PROMPTS = [
  'Why is my flight delayed?',
  'How can I check my connecting flight?',
  'What happens if I miss my connecting flight?',
  'Can I get an alternative flight?',
  'Where can I find my updated gate?',
  'What assistance is available?',
];

function renderFormattedText(text) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={idx} className="text-cyan-200">{part.slice(1, -1)}</em>;
    }
    return <span key={idx}>{part}</span>;
  });
}

export function ChatbotPage() {
  const { passengers, flights, chatHistory, setChatHistory, getRebookingOptionsFor } = useAeroNexus();
  const [selectedPaxId, setSelectedPaxId] = useState(passengers[0]?.id || '');
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showHook, setShowHook] = useState(false);
  const scrollRef = useRef(null);

  const selectedPax = passengers.find((p) => p.id === selectedPaxId) || passengers[0];
  const selectedFlight = flights.find((f) => f.flightNumber === selectedPax?.flightNumber);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatHistory((prev) => [...prev, { id: `U-${Date.now()}`, sender: 'user', text: trimmed, time: now }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const alts = selectedPax ? getRebookingOptionsFor(selectedPax) : [];
      const res = generateChatbotReply(trimmed, selectedPax, selectedFlight, alts);
      setChatHistory((prev) => [
        ...prev,
        {
          id: `B-${Date.now()}`,
          sender: 'bot',
          text: res.reply,
          intent: res.intent,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 450);
  };

  const clearChat = () => {
    setChatHistory([
      {
        id: 'MSG-RESET',
        sender: 'bot',
        time: 'Now',
        intent: 'Welcome',
        text: 'Chat cleared. I am the **AeroNexus AI Passenger Assistant** running in **local demo mode**. Ask any passenger recovery question below.',
      },
    ]);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Generative AI • Local Demo Engine"
        title="AeroNexus AI Passenger Assistant"
        description="Interactive passenger support chatbot distinguishing simulated demo information from confirmed airline operations."
        actions={
          <>
            <button onClick={() => setShowHook((v) => !v)} className="btn-secondary !text-xs">
              <Code2 className="h-4 w-4" /> {showHook ? 'Hide' : 'LLM Hook'}
            </button>
            <button onClick={clearChat} className="btn-secondary !text-xs">
              <Trash2 className="h-4 w-4" /> Clear Chat
            </button>
          </>
        }
      />

      <DemoDisclaimer compact />

      {showHook && (
        <div className="glass-card p-5 border-cyan-400/25 space-y-2 text-xs">
          <div className="font-semibold text-cyan-300 flex items-center gap-2">
            <Code2 className="h-4 w-4" /> Optional Real LLM Integration Structure
          </div>
          <p className="text-slate-300">
            Currently running locally via <code>generateChatbotReply()</code> in <code>src/utils/aiEngines.js</code>. To connect a live LLM provider through FastAPI, configure <code>LLM_PROVIDER</code> and <code>LLM_API_KEY</code> in <code>backend/.env</code> and route requests to <code>POST /api/chatbot</code>.
          </p>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Chat Window */}
        <div className="glass-card lg:col-span-8 flex flex-col h-[580px] overflow-hidden border-cyan-400/25">
          {/* Chat Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-400/15 bg-[#061026]/90 px-5 py-3.5">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-cyan-400/25 to-blue-500/20 border border-cyan-400/35 flex items-center justify-center text-cyan-300">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-sm font-bold text-white">AeroNexus AI Passenger Assistant</div>
                <div className="flex items-center gap-1.5 text-[11px] text-amber-300">
                  <AlertTriangle className="h-3 w-3" /> Simulated Demo Responses • Not Confirmed Airline Data
                </div>
              </div>
            </div>
            <select
              value={selectedPaxId}
              onChange={(e) => setSelectedPaxId(e.target.value)}
              className="rounded-lg border border-slate-700 bg-[#08132d] px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-cyan-400"
              title="Select demo passenger context"
            >
              {passengers.map((p) => (
                <option key={p.id} value={p.id}>
                  Context: {p.name} ({p.flightNumber})
                </option>
              ))}
            </select>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4">
            {chatHistory.map((msg) => {
              const isBot = msg.sender === 'bot';
              return (
                <div key={msg.id} className={`flex gap-3 ${isBot ? '' : 'justify-end'}`}>
                  {isBot && (
                    <div className="h-8 w-8 rounded-lg border border-cyan-400/30 bg-cyan-400/10 flex items-center justify-center text-cyan-300 shrink-0 mt-0.5">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      isBot
                        ? 'border border-slate-700/70 bg-[#07122b] text-slate-200 rounded-tl-sm'
                        : 'bg-gradient-to-r from-cyan-500/25 to-blue-600/25 border border-cyan-400/35 text-white rounded-tr-sm'
                    }`}
                  >
                    {isBot && (
                      <div className="mb-1 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                        <Sparkles className="h-3 w-3" /> {msg.intent || 'Assistant'} • Simulated
                      </div>
                    )}
                    <div>{renderFormattedText(msg.text)}</div>
                    <div className="mt-1.5 text-[10px] text-slate-500 text-right">{msg.time}</div>
                  </div>
                  {!isBot && (
                    <div className="h-8 w-8 rounded-lg border border-blue-400/30 bg-blue-500/15 flex items-center justify-center text-blue-300 shrink-0 mt-0.5">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}
            {isTyping && (
              <div className="flex gap-3 items-center text-xs text-cyan-300">
                <div className="h-8 w-8 rounded-lg border border-cyan-400/30 bg-cyan-400/10 flex items-center justify-center">
                  <Bot className="h-4 w-4 animate-pulse" />
                </div>
                <span className="animate-pulse">Generating local demo response...</span>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="border-t border-cyan-400/15 bg-[#061026]/90 p-3.5 flex gap-2.5"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about delays, connecting flights, rebooking, gates, or assistance..."
              className="input-field flex-1"
            />
            <button type="submit" disabled={!input.trim() || isTyping} className="btn-primary !px-4">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Quick Questions & Context */}
        <div className="lg:col-span-4 space-y-5">
          <div className="glass-card p-5 space-y-3">
            <h3 className="font-display text-base font-semibold text-white">Suggested Questions</h3>
            <div className="space-y-2">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="w-full text-left rounded-xl border border-slate-700/70 bg-[#060f24]/80 px-3.5 py-2.5 text-xs text-slate-200 hover:border-cyan-400/45 hover:bg-cyan-400/10 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {selectedPax && (
            <div className="glass-card p-5 space-y-2.5 text-xs">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">Active Demo Passenger Context</div>
              <div className="font-display text-lg font-bold text-white">{selectedPax.name}</div>
              <div className="space-y-1 text-slate-300 font-mono">
                <div>Flight: {selectedPax.flightNumber} ({selectedPax.origin}→{selectedPax.destination})</div>
                <div>Status: {selectedPax.flightStatus} (+{selectedPax.delayMinutes}m)</div>
                <div>Gate: {selectedPax.gate}</div>
                <div>Connection: {selectedPax.connectingFlight || 'Direct'}</div>
              </div>
              <div className="pt-2 text-[11px] text-amber-200/80 border-t border-slate-800">
                All responses clearly differentiate simulated data from confirmed airline advisories.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
