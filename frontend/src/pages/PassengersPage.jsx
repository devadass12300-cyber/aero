import React, { useMemo, useState } from 'react';
import {
  Search,
  Filter,
  ArrowUpDown,
  AlertTriangle,
  X,
  RefreshCw,
  Bell,
  Headphones,
  ShieldAlert,
  Plane,
  Users,
} from 'lucide-react';
import { useAeroNexus } from '../context/AeroNexusContext';
import { DemoDisclaimer, EmptyState, PageHeader, RiskBadge, StatusBadge } from '../components/UIPrimitives';

export function PassengersPage({ onNavigate, onSelectPassengerForAction }) {
  const { passengers, flights } = useAeroNexus();
  const [search, setSearch] = useState('');
  const [flightFilter, setFlightFilter] = useState('ALL');
  const [riskFilter, setRiskFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('riskScore');
  const [sortDir, setSortDir] = useState('desc');
  const [selectedPax, setSelectedPax] = useState(null);

  const activeFlights = useMemo(() => flights.filter((f) => !f.isAlternative), [flights]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return passengers
      .filter((p) => {
        if (flightFilter !== 'ALL' && p.flightNumber !== flightFilter) return false;
        if (riskFilter !== 'ALL' && p.riskLevel !== riskFilter) return false;
        if (
          q &&
          !(
            p.id.toLowerCase().includes(q) ||
            p.name.toLowerCase().includes(q) ||
            p.flightNumber.toLowerCase().includes(q) ||
            p.destination.toLowerCase().includes(q) ||
            (p.connectingFlight || '').toLowerCase().includes(q)
          )
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        let av = a[sortBy];
        let bv = b[sortBy];
        if (av === null || av === undefined) av = -999;
        if (bv === null || bv === undefined) bv = -999;
        if (typeof av === 'string') return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
        return sortDir === 'asc' ? av - bv : bv - av;
      });
  }, [passengers, search, flightFilter, riskFilter, sortBy, sortDir]);

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortDir(field === 'riskScore' ? 'desc' : 'asc');
    }
  };

  const resetFilters = () => {
    setSearch('');
    setFlightFilter('ALL');
    setRiskFilter('ALL');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Operations • Fictional Demo Records"
        title="Smart Passenger Management"
        description="Search, filter, sort, and inspect affected passengers, connecting-flight buffers, and explicit assistance statuses."
        actions={
          <span className="rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold text-cyan-200">
            Showing {filtered.length} of {passengers.length} passengers
          </span>
        }
      />

      <DemoDisclaimer compact />

      {/* Search & Filter Toolbar */}
      <div className="glass-card p-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-12 items-end">
        <div className="lg:col-span-5">
          <label className="label-text">Search Passenger / ID / Flight</label>
          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="e.g. Aarav, PAX-1001, AN-204, DXB..."
              className="input-field !pl-10"
            />
          </div>
        </div>
        <div className="lg:col-span-3">
          <label className="label-text">Filter by Flight</label>
          <select value={flightFilter} onChange={(e) => setFlightFilter(e.target.value)} className="input-field">
            <option value="ALL">All Flights</option>
            {activeFlights.map((f) => (
              <option key={f.flightNumber} value={f.flightNumber}>
                {f.flightNumber} ({f.origin}→{f.destination}) — {f.status}
              </option>
            ))}
          </select>
        </div>
        <div className="lg:col-span-2">
          <label className="label-text">Risk Level</label>
          <select value={riskFilter} onChange={(e) => setRiskFilter(e.target.value)} className="input-field">
            <option value="ALL">All Risks</option>
            <option value="CRITICAL">CRITICAL</option>
            <option value="HIGH">HIGH</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="LOW">LOW</option>
          </select>
        </div>
        <div className="lg:col-span-2">
          <button onClick={resetFilters} className="btn-secondary w-full">
            <Filter className="h-4 w-4" /> Clear Filters
          </button>
        </div>
      </div>

      {/* Passenger Table */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No matching passengers found"
          description="Try adjusting your search query or clearing the flight/risk filters."
          action={<button onClick={resetFilters} className="btn-secondary">Reset Filters</button>}
        />
      ) : (
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-cyan-400/15 bg-[#061026]/90 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                <tr>
                  {[
                    { key: 'id', label: 'Passenger ID' },
                    { key: 'name', label: 'Passenger' },
                    { key: 'flightNumber', label: 'Flight' },
                    { key: 'destination', label: 'Destination' },
                    { key: 'connectingFlight', label: 'Connecting' },
                    { key: 'scheduledDeparture', label: 'Sched. Dep.' },
                    { key: 'effectiveBuffer', label: 'Conn. Buffer' },
                    { key: 'status', label: 'Status' },
                    { key: 'riskScore', label: 'Risk' },
                    { key: 'assistanceStatus', label: 'Assistance' },
                  ].map((col) => (
                    <th key={col.key} className="px-4 py-3.5 whitespace-nowrap">
                      <button
                        onClick={() => toggleSort(col.key)}
                        className="inline-flex items-center gap-1 hover:text-cyan-300 transition-colors"
                      >
                        {col.label}
                        <ArrowUpDown className="h-3 w-3 opacity-60" />
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {filtered.map((p) => {
                  const tightConn = p.effectiveBuffer !== null && p.effectiveBuffer < 60;
                  return (
                    <tr
                      key={p.id}
                      onClick={() => setSelectedPax(p)}
                      className="cursor-pointer hover:bg-cyan-400/[0.06] transition-colors"
                    >
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold text-cyan-300 whitespace-nowrap">{p.id}</td>
                      <td className="px-4 py-3.5 font-medium text-white whitespace-nowrap">
                        <div>{p.name}</div>
                        <div className="text-[11px] text-slate-400">{p.tier} • {p.bookingRef}</div>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs whitespace-nowrap">
                        <div className="text-slate-100 font-semibold">{p.flightNumber}</div>
                        {p.delayMinutes > 0 && <div className="text-[10px] text-amber-300">+{p.delayMinutes}m</div>}
                      </td>
                      <td className="px-4 py-3.5 text-slate-300 whitespace-nowrap">{p.origin} → {p.destination}</td>
                      <td className="px-4 py-3.5 font-mono text-xs text-slate-300 whitespace-nowrap">
                        {p.connectingFlight ? `${p.connectingFlight} (${p.connectingDestination})` : 'Direct'}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-slate-300 whitespace-nowrap">{p.scheduledDeparture}</td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {p.effectiveBuffer !== null ? (
                          <span className={`inline-flex items-center gap-1 font-mono text-xs font-semibold ${p.effectiveBuffer <= 0 ? 'text-rose-400' : tightConn ? 'text-amber-300' : 'text-emerald-300'}`}>
                            {tightConn && <AlertTriangle className="h-3.5 w-3.5" />}
                            {p.effectiveBuffer} min
                          </span>
                        ) : (
                          <span className="text-xs text-slate-500">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap"><StatusBadge status={p.status} /></td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <RiskBadge level={p.riskLevel} />
                          <span className="font-mono text-[11px] text-slate-400">{p.riskScore}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {p.assistanceRequired !== 'None' ? (
                          <StatusBadge status={p.assistanceStatus} />
                        ) : (
                          <span className="text-xs text-slate-500">None</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Passenger Detail Drawer */}
      {selectedPax && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm" onClick={() => setSelectedPax(null)} />
          <div className="relative z-10 w-full max-w-lg bg-[#060f24] border-l border-cyan-400/25 h-full overflow-y-auto p-6 shadow-2xl animate-fade-in-up">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-cyan-300 font-semibold">{selectedPax.id}</span>
                  <RiskBadge level={selectedPax.riskLevel} />
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">{selectedPax.name}</h2>
                <p className="text-xs text-slate-400">Booking Ref: {selectedPax.bookingRef} • Tier: {selectedPax.tier} (Fictional Demo Data)</p>
              </div>
              <button onClick={() => setSelectedPax(null)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {/* Itinerary */}
              <div className="rounded-xl border border-slate-800 bg-[#091530]/80 p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  <Plane className="h-4 w-4" /> Flight Itinerary
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-400">Origin Flight</span>
                    <div className="mt-0.5 font-mono font-semibold text-white">{selectedPax.flightNumber} ({selectedPax.origin}→{selectedPax.destination})</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Gate / Delay</span>
                    <div className="mt-0.5 font-mono text-amber-300">{selectedPax.gate} • +{selectedPax.delayMinutes} min</div>
                  </div>
                  <div>
                    <span className="text-slate-400">Connecting Flight</span>
                    <div className="mt-0.5 font-mono text-white">
                      {selectedPax.connectingFlight ? `${selectedPax.connectingFlight} → ${selectedPax.connectingDestination}` : 'Direct Flight'}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-400">Effective Buffer</span>
                    <div className={`mt-0.5 font-mono font-semibold ${selectedPax.effectiveBuffer !== null && selectedPax.effectiveBuffer < 60 ? 'text-rose-400' : 'text-emerald-300'}`}>
                      {selectedPax.effectiveBuffer !== null ? `${selectedPax.effectiveBuffer} min` : 'N/A'}
                    </div>
                  </div>
                </div>
                {selectedPax.disruptionReason && (
                  <p className="text-xs text-amber-200/90 bg-amber-500/10 border border-amber-400/25 rounded-lg p-2.5">
                    {selectedPax.disruptionReason}
                  </p>
                )}
              </div>

              {/* Risk Breakdown */}
              <div className="rounded-xl border border-slate-800 bg-[#091530]/80 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    <ShieldAlert className="h-4 w-4" /> Explainable Risk Score
                  </span>
                  <span className="font-mono text-lg font-bold text-white">{selectedPax.riskScore} / 100</span>
                </div>
                <p className="text-xs text-slate-400">{selectedPax.riskSummary}</p>
                <div className="space-y-2.5">
                  {selectedPax.riskFactors.map((f) => (
                    <div key={f.factor}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-200 font-medium">{f.factor}</span>
                        <span className="font-mono text-cyan-300">{f.points}/{f.maxPoints}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                          style={{ width: `${(f.points / f.maxPoints) * 100}%` }}
                        />
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{f.detail}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => {
                    onSelectPassengerForAction?.(selectedPax.id);
                    onNavigate('rebooking');
                    setSelectedPax(null);
                  }}
                  className="btn-primary !text-xs"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Find Rebooking
                </button>
                <button
                  onClick={() => {
                    onSelectPassengerForAction?.(selectedPax.id);
                    onNavigate('notifications');
                    setSelectedPax(null);
                  }}
                  className="btn-secondary !text-xs"
                >
                  <Bell className="h-3.5 w-3.5" /> Draft Notification
                </button>
                <button
                  onClick={() => {
                    onSelectPassengerForAction?.(selectedPax.id);
                    onNavigate('assistance');
                    setSelectedPax(null);
                  }}
                  className="btn-secondary !text-xs col-span-2"
                >
                  <Headphones className="h-3.5 w-3.5" /> Open Assistance Center
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
