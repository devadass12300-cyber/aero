import React from 'react';
import { ShieldCheck, Cpu, Database, Layers, Server, ArrowDown, CheckCircle2, Globe } from 'lucide-react';
import { AeroNexusLogo } from '../components/AeroNexusLogo';
import { PageHeader } from '../components/UIPrimitives';

export function AboutPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        badge="Project Overview • Architecture & Ethics"
        title="About AeroNexus"
        description="A B.Tech final-year demonstration platform showcasing AI-driven airport passenger management, transparent risk scoring, and multi-agent recovery coordination."
      />

      {/* Brand Summary */}
      <div className="glass-card p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center gap-6 border-cyan-400/25">
        <AeroNexusLogo size={64} showText={false} />
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-bold text-white">
            Aero<span className="text-cyan-400">Nexus</span> — Smarter Passenger Care. Intelligent Airport Recovery.
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
            AeroNexus demonstrates how generative AI interfaces and specialized multi-agent workflows can assist airport operations staff during flight delays, cancellations, weather events, and tight-connection waves while keeping humans firmly in control of every decision.
          </p>
        </div>
      </div>

      {/* System Architecture Diagram */}
      <div className="glass-card p-6 sm:p-8 space-y-5">
        <div>
          <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
            <Layers className="h-5 w-5 text-cyan-400" /> System Architecture Diagram
          </h2>
          <p className="text-xs text-slate-400 mt-1">Decoupled React frontend, FastAPI backend gateway, LangGraph-ready multi-agent orchestrator, and PostgreSQL-ready ORM layer.</p>
        </div>

        <div className="flex flex-col items-center gap-3 max-w-3xl mx-auto py-2">
          <div className="w-full rounded-2xl border border-cyan-400/35 bg-cyan-400/10 p-4 text-center">
            <div className="flex items-center justify-center gap-2 text-sm font-bold text-cyan-200">
              <Globe className="h-4 w-4" /> React.js + Vite + Tailwind + Recharts + jsPDF
            </div>
            <div className="text-xs text-slate-300 mt-1">12 Interactive Modules • LocalStorage Persistence • Responsive Dark Glass UI</div>
          </div>

          <ArrowDown className="h-5 w-5 text-cyan-400" />

          <div className="w-full rounded-2xl border border-blue-400/35 bg-blue-500/10 p-4 text-center">
            <div className="flex items-center justify-center gap-2 text-sm font-bold text-blue-200">
              <Server className="h-4 w-4" /> Python FastAPI REST Gateway (<code>/api/*</code>)
            </div>
            <div className="text-xs text-slate-300 mt-1">Pydantic v2 Validation • CORS • CSV/JSON Exports • Optional LLM API Hook</div>
          </div>

          <ArrowDown className="h-5 w-5 text-cyan-400" />

          <div className="w-full rounded-2xl border border-violet-400/35 bg-violet-500/10 p-4">
            <div className="flex items-center justify-center gap-2 text-sm font-bold text-violet-200 mb-3">
              <Cpu className="h-4 w-4" /> Multi-Agent AI Layer (LangGraph-Ready)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-center text-slate-200">
              {['Monitoring Agent', 'Flight Analysis', 'Risk Scoring (0-100)', 'Rebooking Agent', 'Comms Agent', 'Assistance Agent', 'AI Coordinator'].map((name) => (
                <div key={name} className="rounded-lg border border-slate-700 bg-[#071128] px-2 py-1.5">{name}</div>
              ))}
              <div className="rounded-lg border border-amber-400/35 bg-amber-500/10 px-2 py-1.5 text-amber-200 font-semibold">Human Approval</div>
            </div>
          </div>

          <ArrowDown className="h-5 w-5 text-cyan-400" />

          <div className="w-full rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-center">
            <div className="flex items-center justify-center gap-2 text-sm font-bold text-emerald-200">
              <Database className="h-4 w-4" /> SQLAlchemy 2.0 ORM (SQLite Demo → PostgreSQL Ready)
            </div>
            <div className="text-xs text-slate-300 mt-1">Flights • Passengers • Assistance Requests • Notification Logs</div>
          </div>
        </div>
      </div>

      {/* Responsible AI Principles */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="glass-card p-6 space-y-3">
          <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-400" /> Responsible & Safe AI Guardrails
          </h3>
          <ul className="space-y-2 text-xs text-slate-300">
            {[
              'All passenger, flight, and booking data is 100% fictional and clearly marked as demo data.',
              'Rebooking proposals require explicit human operator approval—never modifies real reservations.',
              'Risk scoring is fully transparent and explainable across 5 documented factors.',
              'Never infers medical conditions or sensitive personal attributes.',
              'Simulated AI agent and chatbot outputs are clearly labeled as local demonstrations.',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card p-6 space-y-3">
          <h3 className="font-display text-lg font-bold text-white">FastAPI Endpoints Reference</h3>
          <div className="space-y-1.5 font-mono text-[11px] text-slate-300">
            {[
              ['GET', '/api/health', 'Health & mode status'],
              ['GET', '/api/dashboard', 'KPI & risk distribution'],
              ['GET', '/api/passengers', 'Search & filter passengers'],
              ['GET', '/api/risk/analyze', 'Explainable risk scores'],
              ['POST', '/api/agents/run', 'Trigger 7-agent pipeline'],
              ['GET', '/api/rebooking/{id}', 'Alternative flight options'],
              ['POST', '/api/chatbot', 'AI Passenger Assistant'],
              ['POST', '/api/simulate', 'Run disruption what-if'],
              ['GET', '/api/reports/csv', 'Download CSV report'],
            ].map(([method, path, desc]) => (
              <div key={path} className="flex items-center gap-2.5 rounded-lg bg-[#050c1d] border border-slate-800 px-3 py-1.5">
                <span className={`font-bold w-10 ${method === 'POST' ? 'text-amber-300' : 'text-cyan-300'}`}>{method}</span>
                <span className="text-white">{path}</span>
                <span className="ml-auto text-slate-500 hidden sm:inline">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
