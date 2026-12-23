import React, { useEffect, useMemo, useState } from 'react';
import { RefreshCw, CheckCircle2, Clock, Plane, ShieldCheck, Undo2, AlertTriangle } from 'lucide-react';
import { useAeroNexus } from '../context/AeroNexusContext';
import { DemoDisclaimer, EmptyState, PageHeader, RiskBadge, StatusBadge } from '../components/UIPrimitives';

export function SmartRebookingPage({ preselectedPassengerId }) {
  const { passengers, getRebookingOptionsFor, approveRebooking, undoRebooking } = useAeroNexus();

  const atRiskList = useMemo(
    () =>
      [...passengers]
        .filter((p) => p.riskLevel === 'CRITICAL' || p.riskLevel === 'HIGH' || p.approvedRebookingFlight || p.delayMinutes > 0)
        .sort((a, b) => b.riskScore - a.riskScore),
    [passengers]
  );

  const [selectedId, setSelectedId] = useState(preselectedPassengerId || atRiskList[0]?.id || passengers[0]?.id);
  useEffect(() => {
    if (preselectedPassengerId) setSelectedId(preselectedPassengerId);
  }, [preselectedPassengerId]);
  const selectedPax = passengers.find((p) => p.id === selectedId) || atRiskList[0] || passengers[0];
  const options = useMemo(() => (selectedPax ? getRebookingOptionsFor(selectedPax) : []), [selectedPax, getRebookingOptionsFor]);

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Human-in-the-Loop • Demo Schedules Only"
        title="Smart Rebooking Assistant"
        description="Compare feasible alternative sample flights for at-risk passengers. Approving a proposal marks it approved in the demo only—real bookings are never altered."
      />

      <DemoDisclaimer />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* At-Risk Selector */}
        <div className="glass-card p-5 lg:col-span-4 flex flex-col max-h-[620px]">
          <h2 className="font-display text-lg font-semibold text-white mb-3">Disrupted Passengers ({atRiskList.length})</h2>
          <div className="space-y-2 overflow-y-auto pr-1 flex-1">
            {atRiskList.map((p) => {
              const active = p.id === selectedPax?.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSelectedId(p.id)}
                  className={`w-full text-left rounded-xl border p-3.5 transition-all ${
                    active ? 'border-cyan-400/50 bg-cyan-400/10 shadow-glow' : 'border-slate-800 bg-[#060f24]/70 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-semibold text-white">{p.name}</div>
                      <div className="text-[11px] font-mono text-slate-400">{p.flightNumber} • {p.origin}→{p.destination}</div>
                    </div>
                    <RiskBadge level={p.riskLevel} />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">
                      {p.effectiveBuffer !== null ? `Buffer: ${p.effectiveBuffer}m` : 'Direct flight'}
                    </span>
                    {p.approvedRebookingFlight ? (
                      <span className="text-emerald-300 font-semibold">Demo ✓ {p.approvedRebookingFlight}</span>
                    ) : (
                      <StatusBadge status={p.status} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Panel */}
        <div className="lg:col-span-8 space-y-5">
          {selectedPax ? (
            <>
              <div className="glass-card p-5 border-amber-400/25">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider font-semibold text-amber-300">Current Disrupted Itinerary</div>
                    <h2 className="mt-1 font-display text-2xl font-bold text-white">{selectedPax.name}</h2>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">
                      {selectedPax.id} • {selectedPax.flightNumber} ({selectedPax.origin}→{selectedPax.destination}) • Departs {selectedPax.scheduledDeparture} • Delay +{selectedPax.delayMinutes}m
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <RiskBadge level={selectedPax.riskLevel} />
                    {selectedPax.approvedRebookingFlight && (
                      <button onClick={() => undoRebooking(selectedPax.id)} className="text-xs text-amber-300 hover:underline inline-flex items-center gap-1">
                        <Undo2 className="h-3 w-3" /> Undo Demo Approval
                      </button>
                    )}
                  </div>
                </div>
                {selectedPax.effectiveBuffer !== null && selectedPax.effectiveBuffer < 60 && (
                  <div className="mt-3 flex items-center gap-2 rounded-lg bg-rose-500/10 border border-rose-400/30 px-3 py-2 text-xs text-rose-200">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    Connection risk warning: Onward flight <strong>{selectedPax.connectingFlight}</strong> has only <strong>{selectedPax.effectiveBuffer} min</strong> effective buffer.
                  </div>
                )}
              </div>

              {options.length === 0 ? (
                <EmptyState
                  icon={RefreshCw}
                  title="No alternative sample flights available"
                  description="All sample schedules for this route are currently full or cancelled."
                />
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold text-white">Proposed Alternative Flights ({options.length})</h3>
                    <span className="text-xs text-slate-400">Ranked by wait time, terminal & seat availability</span>
                  </div>
                  {options.map((opt) => {
                    const isApproved = selectedPax.approvedRebookingFlight === opt.flightNumber;
                    return (
                      <div
                        key={opt.optionId}
                        className={`glass-card-hover p-5 ${isApproved ? 'border-emerald-400/50 bg-emerald-500/[0.07]' : ''}`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <Plane className="h-4 w-4 text-cyan-400" />
                              <span className="font-mono text-lg font-bold text-white">{opt.flightNumber}</span>
                              <span className="text-xs text-slate-400">{opt.airline}</span>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold border ${
                                  opt.feasibility === 'Recommended'
                                    ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                                    : 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200'
                                }`}
                              >
                                {opt.feasibility} • {opt.matchScore}% match
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 font-mono">
                              <span>{opt.origin} {opt.scheduledDeparture} → {opt.destination} {opt.scheduledArrival}</span>
                              <span className="text-cyan-300">Gate {opt.gate}</span>
                              <span className="inline-flex items-center gap-1 text-amber-200"><Clock className="h-3.5 w-3.5" /> ~{opt.waitTimeMinutes}m wait</span>
                              <span className="text-emerald-300">{opt.availableSeats} demo seats</span>
                            </div>

                            <p className="text-xs text-slate-400 leading-relaxed pt-1">
                              <strong className="text-slate-200">Why recommended:</strong> {opt.rationale}
                            </p>
                          </div>

                          <div className="shrink-0">
                            {isApproved ? (
                              <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-xs font-semibold text-emerald-300">
                                <CheckCircle2 className="h-4 w-4" /> Approved (Demo)
                              </div>
                            ) : (
                              <button
                                onClick={() => approveRebooking(selectedPax.id, opt.flightNumber)}
                                className="btn-primary !text-xs w-full sm:w-auto"
                              >
                                <ShieldCheck className="h-4 w-4" /> Approve Proposal
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
