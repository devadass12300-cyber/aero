import React, { useMemo, useState } from 'react';
import { ShieldAlert, SlidersHorizontal, Info } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { useAeroNexus } from '../context/AeroNexusContext';
import { calculatePassengerRisk } from '../utils/aiEngines';
import { DemoDisclaimer, PageHeader, RiskBadge } from '../components/UIPrimitives';

export function RiskAnalysisPage() {
  const { passengers } = useAeroNexus();
  const [selectedId, setSelectedId] = useState(passengers[0]?.id || 'PAX-1001');

  // Interactive What-If Calculator state
  const [calcDelay, setCalcDelay] = useState(85);
  const [calcBuffer, setCalcBuffer] = useState(65);
  const [calcAltSeats, setCalcAltSeats] = useState(6);
  const [calcAssist, setCalcAssist] = useState('Connection assistance');

  const sortedPassengers = useMemo(
    () => [...passengers].sort((a, b) => b.riskScore - a.riskScore),
    [passengers]
  );

  const selectedPax = sortedPassengers.find((p) => p.id === selectedId) || sortedPassengers[0];

  const sandboxResult = useMemo(
    () =>
      calculatePassengerRisk(
        {
          connectingFlight: 'DEMO-CONN',
          connectionTimeMinutes: calcBuffer,
          assistanceRequired: calcAssist,
        },
        { delayMinutes: calcDelay, status: calcDelay >= 180 ? 'Cancelled' : 'Delayed' },
        calcAltSeats
      ),
    [calcDelay, calcBuffer, calcAltSeats, calcAssist]
  );

  const factorChartData = selectedPax
    ? selectedPax.riskFactors.map((f) => ({
        name: f.factor.replace('Explicit ', '').replace('Available ', '').replace('Connecting-Flight ', 'Conn. '),
        points: f.points,
        max: f.maxPoints,
      }))
    : [];

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Explainable AI • Transparent Logic"
        title="Passenger Risk Detection Engine"
        description="Every passenger priority classification uses a transparent, auditable 100-point weighted formula—never inferring real passenger medical or sensitive conditions."
      />

      <DemoDisclaimer />

      {/* Formula Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { tier: 'CRITICAL', range: '75 – 100 pts', desc: 'Very high missed-connection risk or urgent explicit care required.', border: 'border-rose-400/35' },
          { tier: 'HIGH', range: '50 – 74 pts', desc: 'Limited transfer buffer or significant delay; prepare rebooking.', border: 'border-amber-400/35' },
          { tier: 'MEDIUM', range: '25 – 49 pts', desc: 'Moderate disruption risk; monitor flight and send advisory.', border: 'border-cyan-400/35' },
          { tier: 'LOW', range: '0 – 24 pts', desc: 'Minimal immediate disruption risk under current schedule.', border: 'border-emerald-400/35' },
        ].map((item) => (
          <div key={item.tier} className={`glass-card p-4 border ${item.border}`}>
            <div className="flex items-center justify-between">
              <RiskBadge level={item.tier} />
              <span className="font-mono text-xs text-slate-300">{item.range}</span>
            </div>
            <p className="mt-2.5 text-xs text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Selected Passenger Deep Breakdown + Chart */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card p-5 lg:col-span-5 flex flex-col max-h-[460px]">
          <h2 className="font-display text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-cyan-400" /> Ranked Passenger Risk List
          </h2>
          <div className="space-y-2 overflow-y-auto pr-1 flex-1">
            {sortedPassengers.map((p) => {
              const active = p.id === selectedPax?.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedId(p.id)}
                  className={`w-full text-left rounded-xl border p-3 transition-all ${
                    active
                      ? 'border-cyan-400/50 bg-cyan-400/10 shadow-glow'
                      : 'border-slate-800 bg-[#060f24]/70 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">{p.name}</div>
                      <div className="text-[11px] font-mono text-slate-400">
                        {p.id} • {p.flightNumber} {p.connectingFlight ? `→ ${p.connectingFlight}` : '(Direct)'}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-sm font-bold text-white">{p.riskScore}</span>
                      <RiskBadge level={p.riskLevel} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {selectedPax && (
          <div className="glass-card p-6 lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-cyan-300">{selectedPax.id}</span>
                  <RiskBadge level={selectedPax.riskLevel} />
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">{selectedPax.name}</h2>
                <p className="text-xs text-slate-400 mt-0.5">{selectedPax.riskSummary}</p>
              </div>
              <div className="text-right">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">Total Score</div>
                <div className="font-display text-4xl font-bold text-gradient">{selectedPax.riskScore}</div>
              </div>
            </div>

            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={factorChartData} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                  <XAxis type="number" domain={[0, 35]} stroke="#94a3b8" fontSize={11} />
                  <YAxis type="category" dataKey="name" width={135} stroke="#cbd5e1" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#071128',
                      border: '1px solid rgba(34,211,238,0.28)',
                      borderRadius: '10px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="points" name="Points" radius={[0, 6, 6, 0]}>
                    {factorChartData.map((entry, idx) => (
                      <Cell key={entry.name} fill={idx < 2 ? '#22d3ee' : '#3b82f6'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {selectedPax.riskFactors.map((f) => (
                <div key={f.factor} className="rounded-xl border border-slate-800 bg-[#060f24]/80 p-3">
                  <div className="flex justify-between text-xs font-semibold text-white">
                    <span>{f.factor}</span>
                    <span className="font-mono text-cyan-300">{f.points}/{f.maxPoints}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">{f.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Explainable Calculator */}
      <div className="glass-card p-6 border-cyan-400/25">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              <SlidersHorizontal className="h-5 w-5 text-cyan-400" /> Interactive Risk Score Sandbox
            </h2>
            <p className="text-xs text-slate-400">Adjust variables below to inspect how AeroNexus calculates risk classification in real time.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-2xl font-bold text-white">{sandboxResult.score}/100</span>
            <RiskBadge level={sandboxResult.level} />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="label-text">Flight Delay: <span className="text-cyan-300">{calcDelay} min</span></label>
            <input type="range" min={0} max={200} value={calcDelay} onChange={(e) => setCalcDelay(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div>
            <label className="label-text">Sched. Buffer: <span className="text-cyan-300">{calcBuffer} min</span></label>
            <input type="range" min={20} max={200} value={calcBuffer} onChange={(e) => setCalcBuffer(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div>
            <label className="label-text">Alt. Seats Open: <span className="text-cyan-300">{calcAltSeats}</span></label>
            <input type="range" min={0} max={30} value={calcAltSeats} onChange={(e) => setCalcAltSeats(Number(e.target.value))} className="w-full accent-cyan-400" />
          </div>
          <div>
            <label className="label-text">Explicit Assistance Request</label>
            <select value={calcAssist} onChange={(e) => setCalcAssist(e.target.value)} className="input-field !py-2">
              <option value="None">None</option>
              <option value="Connection assistance">Connection assistance</option>
              <option value="Mobility assistance">Mobility assistance</option>
              <option value="Family assistance">Family assistance</option>
              <option value="Language support">Language support</option>
              <option value="General assistance">General assistance</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-2.5 text-xs text-cyan-100">
          <Info className="h-4 w-4 text-cyan-400 shrink-0" />
          <span>
            Effective Connection Buffer: <strong className="font-mono">{sandboxResult.effectiveBuffer} min</strong> — {sandboxResult.summary}
          </span>
        </div>
      </div>
    </div>
  );
}
