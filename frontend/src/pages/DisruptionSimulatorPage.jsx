import React, { useMemo, useState } from 'react';
import {
  Zap,
  RotateCcw,
  CloudRain,
  Clock,
  XCircle,
  PlaneLanding,
  DoorOpen,
  CheckCircle2,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { useAeroNexus } from '../context/AeroNexusContext';
import { DemoDisclaimer, PageHeader } from '../components/UIPrimitives';

const SCENARIOS = [
  { id: 'delay', label: 'Flight Delay', icon: Clock, desc: 'Extend flight departure delay and compress connection buffers.' },
  { id: 'cancellation', label: 'Flight Cancellation', icon: XCircle, desc: 'Cancel selected flight(s) and escalate passengers to critical recovery.' },
  { id: 'rainfall', label: 'Heavy Rainfall', icon: CloudRain, desc: 'Simulate severe weather holding patterns across departures.' },
  { id: 'missed_connection', label: 'Missed Connecting Flight', icon: PlaneLanding, desc: 'Trigger inbound disruption forcing missed onward connections.' },
  { id: 'gate_change', label: 'Gate Change', icon: DoorOpen, desc: 'Reassign terminal gates and generate passenger gate alerts.' },
];

const PIPELINE_STEPS = [
  '1. Identify affected passengers',
  '2. Calculate connection risks',
  '3. Update passenger priority',
  '4. Activate relevant AI agents',
  '5. Generate recovery recommendations',
  '6. Generate draft passenger notifications',
  '7. Update command dashboard statistics',
];

export function DisruptionSimulatorPage({ onNavigate }) {
  const {
    flights,
    dashboardStats,
    simulationCount,
    simulationHistory,
    simulateDisruption,
    resetSimulation,
    isAgentsRunning,
  } = useAeroNexus();

  const activeFlights = useMemo(() => flights.filter((f) => !f.isAlternative), [flights]);

  const [scenario, setScenario] = useState('rainfall');
  const [targetFlight, setTargetFlight] = useState('AN-204');
  const [delayMinutes, setDelayMinutes] = useState(95);
  const [affectedCount, setAffectedCount] = useState(5);
  const [notes, setNotes] = useState('');
  const [beforeSnapshot, setBeforeSnapshot] = useState(null);
  const [completedSteps, setCompletedSteps] = useState(0);

  const handleSimulate = async () => {
    setBeforeSnapshot({ ...dashboardStats });
    setCompletedSteps(0);
    const interval = setInterval(() => {
      setCompletedSteps((s) => (s < 6 ? s + 1 : s));
    }, 340);

    await simulateDisruption({ scenario, targetFlight, delayMinutes, affectedCount, notes });
    clearInterval(interval);
    setCompletedSteps(7);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge={`What-If Engine • Simulations Run: ${simulationCount}`}
        title="Interactive Disruption Simulator"
        description="Stress-test airport operations with simulated scenarios and watch all 7 AI agents, risk priorities, notifications, and dashboard KPIs update automatically."
        actions={
          <button onClick={() => { resetSimulation(); setCompletedSteps(0); setBeforeSnapshot(null); }} className="btn-danger">
            <RotateCcw className="h-4 w-4" /> Reset Simulation
          </button>
        }
      />

      <DemoDisclaimer />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Scenario Builder */}
        <div className="lg:col-span-7 space-y-5">
          <div className="glass-card p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-white">1. Select Disruption Scenario</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {SCENARIOS.map((sc) => {
                const Icon = sc.icon;
                const active = scenario === sc.id;
                return (
                  <button
                    key={sc.id}
                    onClick={() => setScenario(sc.id)}
                    className={`text-left rounded-xl border p-3.5 transition-all ${
                      active
                        ? 'border-cyan-400 bg-cyan-400/12 shadow-glow'
                        : 'border-slate-800 bg-[#060f24]/80 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <Icon className={`h-4 w-4 ${active ? 'text-cyan-300' : 'text-slate-400'}`} />
                      {sc.label}
                    </div>
                    <p className="mt-1 text-[11px] text-slate-400">{sc.desc}</p>
                  </button>
                );
              })}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 pt-2 border-t border-slate-800">
              <div>
                <label className="label-text">Target Flight</label>
                <select value={targetFlight} onChange={(e) => setTargetFlight(e.target.value)} className="input-field">
                  <option value="ALL">All Active Flights (Hub-Wide)</option>
                  {activeFlights.map((f) => (
                    <option key={f.flightNumber} value={f.flightNumber}>
                      {f.flightNumber} ({f.origin}→{f.destination}) — {f.status}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-text">Affected Passengers: <span className="text-cyan-300">{affectedCount}</span></label>
                <input
                  type="range"
                  min={1}
                  max={18}
                  value={affectedCount}
                  onChange={(e) => setAffectedCount(Number(e.target.value))}
                  className="w-full accent-cyan-400 mt-2.5"
                />
              </div>
              <div>
                <label className="label-text">Delay Duration: <span className="text-amber-300">{delayMinutes} min</span></label>
                <input
                  type="range"
                  min={15}
                  max={240}
                  step={5}
                  value={delayMinutes}
                  onChange={(e) => setDelayMinutes(Number(e.target.value))}
                  className="w-full accent-amber-400 mt-2.5"
                />
              </div>
              <div>
                <label className="label-text">Optional Scenario Note</label>
                <input
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Monsoon squall on runway 28"
                  className="input-field"
                />
              </div>
            </div>

            <button onClick={handleSimulate} disabled={isAgentsRunning} className="btn-primary w-full !py-3.5 !text-base">
              {isAgentsRunning ? <Loader2 className="h-5 w-5 animate-spin" /> : <Zap className="h-5 w-5" />}
              {isAgentsRunning ? 'Running Multi-Agent Recovery Pipeline...' : 'Simulate Disruption'}
            </button>
          </div>
        </div>

        {/* Live Pipeline Status & Before/After Delta */}
        <div className="lg:col-span-5 space-y-5">
          <div className="glass-card p-6 space-y-3 border-cyan-400/20">
            <h2 className="font-display text-lg font-semibold text-white">2. Automated Simulation Checklist</h2>
            <div className="space-y-2.5">
              {PIPELINE_STEPS.map((label, idx) => {
                const done = completedSteps > idx;
                const running = isAgentsRunning && completedSteps === idx;
                return (
                  <div
                    key={label}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-xs transition-all ${
                      done
                        ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                        : running
                        ? 'border-cyan-400/45 bg-cyan-400/10 text-cyan-200'
                        : 'border-slate-800 bg-[#060f24]/70 text-slate-400'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    ) : running ? (
                      <Loader2 className="h-4 w-4 text-cyan-300 animate-spin shrink-0" />
                    ) : (
                      <span className="h-4 w-4 rounded-full border border-slate-600 shrink-0" />
                    )}
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>

            {completedSteps === 7 && (
              <div className="pt-2 flex flex-wrap gap-2">
                <button onClick={() => onNavigate('dashboard')} className="btn-secondary !py-1.5 !px-3 !text-xs">
                  View Dashboard <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button onClick={() => onNavigate('notifications')} className="btn-secondary !py-1.5 !px-3 !text-xs">
                  View Draft Alerts <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          {beforeSnapshot && (
            <div className="glass-card p-5 space-y-3 border-amber-400/25">
              <h3 className="font-display text-base font-semibold text-white">Before vs After KPI Impact</h3>
              <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
                {[
                  { label: 'Affected', before: beforeSnapshot.affectedPassengers, after: dashboardStats.affectedPassengers },
                  { label: 'Critical', before: beforeSnapshot.criticalRisk, after: dashboardStats.criticalRisk },
                  { label: 'Missed Risk', before: beforeSnapshot.missedConnections, after: dashboardStats.missedConnections },
                ].map((d) => (
                  <div key={d.label} className="rounded-xl border border-slate-800 bg-[#060f24] p-2.5">
                    <div className="text-slate-400">{d.label}</div>
                    <div className="mt-1 font-mono text-sm font-bold text-white">
                      {d.before} <span className="text-cyan-400">→</span> <span className={d.after > d.before ? 'text-rose-400' : 'text-emerald-300'}>{d.after}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {simulationHistory.length > 0 && (
            <div className="glass-card p-5 space-y-2.5">
              <h3 className="font-display text-sm font-semibold text-white">Recent Simulations</h3>
              {simulationHistory.map((h) => (
                <div key={h.id} className="flex items-center justify-between text-xs rounded-lg border border-slate-800 bg-[#050c1d] px-3 py-2">
                  <div>
                    <div className="text-white font-medium">{h.scenario}</div>
                    <div className="text-[11px] text-slate-400">{h.targetFlight} • {h.affectedCount} pax</div>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">{h.timestamp}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
