import React from 'react';
import { Cpu, Play, ArrowRight, Terminal, CheckCircle2, Layers, AlertCircle } from 'lucide-react';
import { useAeroNexus } from '../context/AeroNexusContext';
import { DemoDisclaimer, PageHeader, StatusBadge } from '../components/UIPrimitives';

export function AgentsControlRoomPage() {
  const {
    agents,
    agentLogs,
    coordinatorRecommendation,
    isAgentsRunning,
    activeAgentIndex,
    lastAnalysisTime,
    runMultiAgentAnalysis,
  } = useAeroNexus();

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Multi-Agent AI • LangGraph-Ready"
        title="AI Agent Control Room"
        description="Orchestrate all 7 specialized local recovery agents in sequence and inspect their communication flow, progress, and synthesized recommendation."
        actions={
          <button onClick={() => runMultiAgentAnalysis()} disabled={isAgentsRunning} className="btn-primary">
            <Play className="h-4 w-4" />
            {isAgentsRunning ? 'Executing Pipeline...' : 'Run AI Analysis'}
          </button>
        }
      />

      <DemoDisclaimer compact />

      {/* Communication Flow Diagram */}
      <div className="glass-card p-6 border-cyan-400/25 overflow-x-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
              <Layers className="h-5 w-5 text-cyan-400" /> Agent Communication Flow
            </h2>
            <p className="text-xs text-slate-400">
              Sequential state-passing pipeline (local simulation — ready to swap each node for LangGraph / LLM calls).
            </p>
          </div>
          {lastAnalysisTime && (
            <span className="text-xs font-mono text-emerald-300">Last run: {lastAnalysisTime}</span>
          )}
        </div>

        <div className="flex items-center gap-2 min-w-[760px] py-2">
          {agents.map((agent, idx) => {
            const isActive = idx === activeAgentIndex;
            const isDone = agent.status === 'Completed' || agent.status === 'Awaiting Approval';
            return (
              <React.Fragment key={agent.id}>
                <div
                  className={`flex-1 rounded-xl border p-3 text-center transition-all duration-300 ${
                    isActive
                      ? 'border-cyan-400 bg-cyan-400/15 shadow-glow-strong scale-[1.03]'
                      : isDone
                      ? 'border-emerald-400/40 bg-emerald-500/10'
                      : 'border-slate-700/70 bg-[#060f24]/80'
                  }`}
                >
                  <div className="font-mono text-[10px] text-cyan-300">{agent.id}</div>
                  <div className="mt-1 text-xs font-semibold text-white leading-tight">{agent.shortName}</div>
                  <div className="mt-1.5 text-[10px] text-slate-400">{agent.status}</div>
                </div>
                {idx < agents.length - 1 && (
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isDone ? 'text-emerald-400' : isActive ? 'text-cyan-300 animate-pulse' : 'text-slate-600'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* 7 Agent Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {agents.map((agent, idx) => {
          const isCoordinator = idx === 6;
          return (
            <div
              key={agent.id}
              className={`glass-card-hover p-5 flex flex-col justify-between gap-4 ${
                isCoordinator ? 'sm:col-span-2 lg:col-span-3 xl:col-span-2 border-cyan-400/35 bg-gradient-to-br from-cyan-400/[0.08] to-blue-500/[0.06]' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl border border-cyan-400/30 bg-cyan-400/10 flex items-center justify-center text-cyan-300 shrink-0">
                      <Cpu className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] text-cyan-300">{agent.id}</span>
                      <h3 className="font-display text-sm font-bold text-white leading-tight">{agent.name}</h3>
                    </div>
                  </div>
                  <StatusBadge status={agent.status} />
                </div>

                <p className="mt-3 text-xs text-slate-400 leading-relaxed">{agent.responsibility}</p>

                <div className="mt-3 rounded-lg border border-slate-800 bg-[#050c1d]/90 p-2.5 text-xs text-slate-200">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 block mb-0.5">Latest Activity</span>
                  {agent.latestActivity}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Analysis Progress</span>
                  <span className="font-mono text-cyan-300">{agent.progress}% {agent.durationMs ? `(${agent.durationMs}ms)` : ''}</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      agent.status === 'Completed'
                        ? 'bg-emerald-400'
                        : agent.status === 'Awaiting Approval'
                        ? 'bg-amber-400'
                        : 'bg-gradient-to-r from-cyan-400 to-blue-500'
                    }`}
                    style={{ width: `${agent.progress}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Unified Recommendation + Execution Log */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card p-6 lg:col-span-6 border-cyan-400/25">
          <div className="flex items-center gap-2 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2">
            <CheckCircle2 className="h-4 w-4" /> AI Coordinator Unified Recommendation
          </div>
          <p className="text-sm text-slate-100 leading-relaxed">{coordinatorRecommendation}</p>
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-400/25 bg-amber-500/5 p-3 text-xs text-amber-200/90">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              <strong>Simulated Local Mode:</strong> These agents execute deterministic TypeScript/JavaScript orchestration logic locally. Backend Python classes in <code>backend/app/services/agents.py</code> are structured for seamless LangGraph & LLM integration.
            </span>
          </div>
        </div>

        <div className="glass-card p-5 lg:col-span-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-white mb-3">
            <Terminal className="h-4 w-4 text-cyan-400" /> Agent Execution Log
          </div>
          <div className="space-y-2 max-h-52 overflow-y-auto pr-1 font-mono text-[11px]">
            {agentLogs.map((log) => (
              <div key={log.id} className="rounded-lg border border-slate-800/80 bg-[#050b1a] px-3 py-2 flex gap-2.5">
                <span className="text-slate-500 shrink-0">{log.time}</span>
                <span className="text-cyan-300 font-semibold shrink-0">[{log.agent}]</span>
                <span className="text-slate-300">{log.message}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
