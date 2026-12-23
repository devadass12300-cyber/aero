import React from 'react';
import {
  ArrowRight,
  Cpu,
  ShieldAlert,
  RefreshCw,
  MessageSquareCode,
  Bell,
  Headphones,
  Zap,
  CheckCircle2,
  Radar,
  Plane,
  Layers,
  Sparkles,
} from 'lucide-react';
import { AeroNexusLogo } from '../components/AeroNexusLogo';
import { useAeroNexus } from '../context/AeroNexusContext';

const FEATURES = [
  { icon: ShieldAlert, title: 'Explainable Risk Detection', desc: 'Transparent 0–100 scoring across delay duration, connection buffer, seat capacity, and explicit assistance needs.' },
  { icon: Cpu, title: '7-Agent AI Control Room', desc: 'Specialized monitoring, flight analysis, risk, rebooking, communication, assistance, and coordinator agents.' },
  { icon: RefreshCw, title: 'Smart Rebooking Assistant', desc: 'Compares sample alternative flights with feasibility scores and requires human operator approval.' },
  { icon: MessageSquareCode, title: 'AI Passenger Assistant', desc: 'Context-aware demo chatbot explaining delays, connection buffers, gates, and recovery workflows.' },
  { icon: Bell, title: 'Personalized Notifications', desc: 'Generates polite, editable alerts for delays, gate changes, cancellations, and alternative proposals.' },
  { icon: Headphones, title: 'Assistance Coordination', desc: 'Tracks explicit mobility, family, language, connection, and general care requests across teams.' },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Monitor Flights & Itineraries', desc: 'Detects simulated delays, cancellations, and gate changes across passenger connections.' },
  { step: '02', title: 'Score Connection Risk', desc: 'Computes transparent, weighted risk tiers (CRITICAL / HIGH / MEDIUM / LOW) with plain reasons.' },
  { step: '03', title: 'Coordinate Multi-Agent AI', desc: 'Runs 7 specialized agents sequentially to find alternatives, draft alerts, and organize care teams.' },
  { step: '04', title: 'Human-Approved Recovery', desc: 'Operators review, edit, approve rebooking proposals, dispatch demo alerts, and export reports.' },
];

export function HomePage({ onNavigate }) {
  const { dashboardStats, flights } = useAeroNexus();

  const scrollToFeatures = () => {
    document.getElementById('features-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#040918] text-slate-100 cyber-grid relative overflow-x-clip">
      {/* Ambient glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-cyan-500/12 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 h-[480px] w-[480px] rounded-full bg-blue-600/15 blur-[130px]" />
      </div>

      {/* Top Nav */}
      <header className="sticky top-0 z-40 border-b border-cyan-400/10 bg-[#040918]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-4">
          <AeroNexusLogo size={38} subtitle />
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <button onClick={scrollToFeatures} className="hover:text-cyan-300 transition-colors">Features</button>
            <button onClick={() => document.getElementById('how-section')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-cyan-300 transition-colors">How It Works</button>
            <button onClick={() => onNavigate('agents')} className="hover:text-cyan-300 transition-colors">AI Control Room</button>
            <button onClick={() => onNavigate('about')} className="hover:text-cyan-300 transition-colors">About</button>
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={() => onNavigate('simulator')} className="hidden sm:inline-flex btn-secondary !py-2 !px-3.5 !text-xs">
              <Zap className="h-3.5 w-3.5" /> Simulator
            </button>
            <button onClick={() => onNavigate('dashboard')} className="btn-primary !py-2 !px-4 !text-xs">
              Open Dashboard <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-200 shadow-glow">
              <Sparkles className="h-3.5 w-3.5" />
              Smarter Passenger Care. Intelligent Airport Recovery.
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-bold leading-[1.08] tracking-tight text-white">
              Revolutionizing Airport Passenger Management with{' '}
              <span className="text-gradient">AI</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300/90 max-w-2xl leading-relaxed">
              AeroNexus combines explainable risk detection, a 7-agent collaborative AI architecture, smart rebooking proposals, and personalized passenger care into one futuristic airport operations command center.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button onClick={() => onNavigate('dashboard')} className="btn-primary !px-6 !py-3.5 !text-base">
                Get Started <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={scrollToFeatures} className="btn-secondary !px-6 !py-3.5 !text-base">
                Explore Features
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-cyan-400" /> Fictional Demo Data</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-cyan-400" /> Human-in-the-Loop Approval</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-cyan-400" /> LangGraph-Ready Architecture</span>
            </div>
          </div>

          {/* Futuristic Radar / Flight Network Visual */}
          <div className="lg:col-span-5">
            <div className="glass-card p-6 relative overflow-hidden border-cyan-400/25 shadow-glow animate-float">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300 uppercase tracking-wider">
                  <Radar className="h-4 w-4 animate-spin" style={{ animationDuration: '9s' }} />
                  Live Demo Telemetry
                </div>
                <span className="rounded-full bg-emerald-500/15 border border-emerald-400/35 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                  7 Agents Ready
                </span>
              </div>

              <svg viewBox="0 0 360 220" className="w-full h-auto rounded-xl bg-[#040a1a] border border-cyan-400/10">
                <defs>
                  <radialGradient id="radGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(0,229,255,0.22)" />
                    <stop offset="100%" stopColor="rgba(0,229,255,0)" />
                  </radialGradient>
                </defs>
                <circle cx="180" cy="110" r="95" fill="url(#radGlow)" />
                <circle cx="180" cy="110" r="85" stroke="#22d3ee" strokeOpacity="0.18" fill="none" />
                <circle cx="180" cy="110" r="55" stroke="#22d3ee" strokeOpacity="0.22" fill="none" strokeDasharray="4 4" />
                <circle cx="180" cy="110" r="25" stroke="#3b82f6" strokeOpacity="0.3" fill="none" />
                {/* Animated flight arcs */}
                <path d="M55 150 Q140 40 245 75" stroke="#00e5ff" strokeWidth="1.8" fill="none" strokeDasharray="6 6" className="animate-dash" />
                <path d="M75 75 Q180 185 305 125" stroke="#3b82f6" strokeWidth="1.6" fill="none" strokeDasharray="5 5" className="animate-dash" />
                <path d="M180 110 L295 55" stroke="#f59e0b" strokeWidth="1.4" fill="none" strokeDasharray="4 4" />
                {/* Airport hub nodes */}
                {[
                  { x: 55, y: 150, label: 'BOM' },
                  { x: 75, y: 75, label: 'DEL' },
                  { x: 180, y: 110, label: 'HUB' },
                  { x: 245, y: 75, label: 'DXB' },
                  { x: 295, y: 55, label: 'LHR' },
                  { x: 305, y: 125, label: 'SIN' },
                ].map((node) => (
                  <g key={node.label}>
                    <circle cx={node.x} cy={node.y} r="5" fill={node.label === 'HUB' ? '#00e5ff' : '#3b82f6'} />
                    <circle cx={node.x} cy={node.y} r="9" stroke="#22d3ee" strokeOpacity="0.35" fill="none" />
                    <text x={node.x} y={node.y + 18} textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="JetBrains Mono, monospace">
                      {node.label}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-2.5">
                  <div className="font-mono text-lg font-bold text-cyan-300">{flights.filter((f) => !f.isAlternative).length}</div>
                  <div className="text-[10px] text-slate-400">Active Flights</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-2.5">
                  <div className="font-mono text-lg font-bold text-amber-300">{dashboardStats.affectedPassengers}</div>
                  <div className="text-[10px] text-slate-400">Affected Pax</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-2.5">
                  <div className="font-mono text-lg font-bold text-rose-300">{dashboardStats.criticalRisk}</div>
                  <div className="text-[10px] text-slate-400">Critical Risk</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Passengers Monitored', value: dashboardStats.totalPassengers, note: 'Fictional demo itineraries' },
            { label: 'Specialized AI Agents', value: '7', note: 'LangGraph-ready pipeline' },
            { label: 'Alternative Schedules', value: flights.filter((f) => f.isAlternative).length, note: 'Ready for rebooking checks' },
            { label: 'Risk Scoring Weights', value: '5 Factors', note: '100% explainable formula' },
          ].map((stat) => (
            <div key={stat.label} className="glass-card-hover p-6">
              <div className="font-display text-3xl font-bold text-gradient">{stat.value}</div>
              <div className="mt-1 text-sm font-semibold text-white">{stat.label}</div>
              <div className="mt-0.5 text-xs text-slate-400">{stat.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Tech Overview */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-20">
        <div className="glass-card p-7 sm:p-10 border-cyan-400/20">
          <div className="grid gap-8 lg:grid-cols-3 items-center">
            <div className="lg:col-span-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <Layers className="h-4 w-4" /> AI Technology Stack
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                Built for Transparent, Safe Airport AI
              </h2>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                Runs cleanly in local demo mode with modular interfaces ready for FastAPI, PostgreSQL, LangGraph, and LLM API upgrades.
              </p>
            </div>
            <div className="lg:col-span-2 grid gap-4 sm:grid-cols-2">
              {[
                { title: 'Multi-Agent Orchestration', desc: '7 decoupled agents share state for monitoring, scoring, rebooking, comms, and assistance.' },
                { title: 'Explainable Risk Scoring', desc: 'No black-box predictions—every score shows exact point contributions per factor.' },
                { title: 'Generative AI Comms (Hook)', desc: 'Context-aware demo notifications & chatbot with pluggable LLM provider support.' },
                { title: 'Human-in-the-Loop Safety', desc: 'Never modifies real bookings and never infers sensitive medical conditions.' },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-slate-700/60 bg-[#060f24]/80 p-4">
                  <div className="font-semibold text-white text-sm flex items-center gap-2">
                    <Plane className="h-4 w-4 text-cyan-400" />
                    {item.title}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features-section" className="mx-auto max-w-7xl px-5 sm:px-8 pb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Intelligent Passenger Management Modules
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Every module works interactively right in the browser with persistent local demo state.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="glass-card-hover p-6 space-y-3">
                <div className="h-11 w-11 rounded-xl border border-cyan-400/25 bg-gradient-to-br from-cyan-400/20 to-blue-500/10 flex items-center justify-center text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-section" className="mx-auto max-w-7xl px-5 sm:px-8 pb-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl font-bold text-white">How AeroNexus Works</h2>
          <p className="mt-2 text-sm text-slate-400">End-to-end disruption detection to approved passenger recovery.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.step} className="glass-card p-6 relative overflow-hidden">
              <div className="font-mono text-4xl font-bold text-cyan-400/20">{item.step}</div>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button onClick={() => onNavigate('dashboard')} className="btn-primary !px-8 !py-3.5 !text-base">
            Launch Command Dashboard <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-cyan-400/10 bg-[#030712]/90 py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <AeroNexusLogo size={28} />
            <span className="hidden sm:inline text-slate-600">|</span>
            <span>Intelligent Smart Passenger Management & Recovery System</span>
          </div>
          <div className="text-center sm:text-right">
            Demonstration project using simulated fictional data. No real airline systems connected.
          </div>
        </div>
      </footer>
    </div>
  );
}
