import React, { useEffect, useMemo, useState } from 'react';
import { Headphones, Plus, X, CheckCircle2, Clock, AlertCircle, Users } from 'lucide-react';
import { useAeroNexus } from '../context/AeroNexusContext';
import { ASSISTANCE_CATEGORIES, SUPPORT_TEAMS } from '../data/seedData';
import { DemoDisclaimer, EmptyState, PageHeader, RiskBadge, StatCard, StatusBadge } from '../components/UIPrimitives';

export function AssistancePage({ preselectedPassengerId }) {
  const { passengers, assistance, addAssistanceRequest, updateAssistanceRequest } = useAeroNexus();
  const [catFilter, setCatFilter] = useState('ALL');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    passengerId: preselectedPassengerId || passengers[0]?.id || 'PAX-1001',
    category: ASSISTANCE_CATEGORIES[0],
    priority: 'HIGH',
    assignedTeam: SUPPORT_TEAMS[0],
    description: '',
  });
  const [error, setError] = useState('');
  useEffect(() => {
    if (preselectedPassengerId) setForm((prev) => ({ ...prev, passengerId: preselectedPassengerId }));
  }, [preselectedPassengerId]);

  const filtered = useMemo(
    () => assistance.filter((a) => (catFilter === 'ALL' ? true : a.category === catFilter)),
    [assistance, catFilter]
  );

  const counts = useMemo(() => ({
    total: assistance.length,
    pending: assistance.filter((a) => a.status === 'Pending').length,
    inProgress: assistance.filter((a) => a.status === 'In Progress').length,
    resolved: assistance.filter((a) => a.status === 'Resolved').length,
  }), [assistance]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.description.trim().length < 6) {
      setError('Please enter a brief explicit request description (at least 6 characters).');
      return;
    }
    setError('');
    addAssistanceRequest(form);
    setForm((prev) => ({ ...prev, description: '' }));
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Passenger Care • Explicit Demo Requests Only"
        title="Passenger Assistance Center"
        description="Organize, prioritize, assign, and track explicit passenger assistance requests. AeroNexus never infers sensitive needs."
        actions={
          <button onClick={() => setShowModal(true)} className="btn-primary">
            <Plus className="h-4 w-4" /> New Assistance Request
          </button>
        }
      />

      <DemoDisclaimer compact />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Requests" value={counts.total} icon={Headphones} accent="blue" />
        <StatCard title="Pending" value={counts.pending} icon={AlertCircle} accent="amber" />
        <StatCard title="In Progress" value={counts.inProgress} icon={Clock} accent="cyan" />
        <StatCard title="Resolved" value={counts.resolved} icon={CheckCircle2} accent="emerald" />
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {['ALL', ...ASSISTANCE_CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setCatFilter(cat)}
            className={`rounded-xl px-3.5 py-2 text-xs font-medium border transition-colors ${
              catFilter === cat
                ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                : 'border-slate-700/70 bg-[#060f24]/80 text-slate-400 hover:text-white'
            }`}
          >
            {cat === 'ALL' ? 'All Categories' : cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No requests in this category"
          description="Select another category or create a new explicit demo assistance request."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <div key={item.id} className="glass-card-hover p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-cyan-300 font-semibold">{item.id}</span>
                      <span className="font-mono text-xs text-slate-400">{item.flightNumber}</span>
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">{item.passengerName}</h3>
                    <span className="text-[11px] text-cyan-200 font-medium">{item.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RiskBadge level={item.priority} />
                    <StatusBadge status={item.status} />
                  </div>
                </div>

                <p className="text-xs text-slate-300 rounded-xl border border-slate-800 bg-[#050c1d] p-3 leading-relaxed">
                  {item.description}
                </p>

                {item.resolutionNote && (
                  <p className="text-[11px] text-emerald-300 bg-emerald-500/10 border border-emerald-400/25 rounded-lg px-3 py-2">
                    Resolution Note: {item.resolutionNote}
                  </p>
                )}
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2 pt-3 border-t border-slate-800">
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-slate-500 block mb-1">Assigned Team</label>
                  <select
                    value={item.assignedTeam}
                    onChange={(e) => updateAssistanceRequest(item.id, { assignedTeam: e.target.value })}
                    className="input-field !py-1.5 !text-xs"
                  >
                    {SUPPORT_TEAMS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-wider text-slate-500 block mb-1">Request Status</label>
                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateAssistanceRequest(item.id, {
                        status: e.target.value,
                        resolutionNote:
                          e.target.value === 'Resolved'
                            ? item.resolutionNote || 'Completed by assigned demo support team.'
                            : item.resolutionNote,
                      })
                    }
                    className="input-field !py-1.5 !text-xs"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Request Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <form onSubmit={handleSubmit} className="relative z-10 glass-card w-full max-w-lg p-6 border-cyan-400/30 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="font-display text-xl font-bold text-white">Create Explicit Assistance Request</h2>
              <button type="button" onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div>
              <label className="label-text">Passenger</label>
              <select value={form.passengerId} onChange={(e) => setForm((f) => ({ ...f, passengerId: e.target.value }))} className="input-field">
                {passengers.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} ({p.flightNumber})</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label-text">Category</label>
                <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className="input-field">
                  {ASSISTANCE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="label-text">Priority</label>
                <select value={form.priority} onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value }))} className="input-field">
                  <option value="CRITICAL">CRITICAL</option>
                  <option value="HIGH">HIGH</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="LOW">LOW</option>
                </select>
              </div>
            </div>
            <div>
              <label className="label-text">Assign Support Team</label>
              <select value={form.assignedTeam} onChange={(e) => setForm((f) => ({ ...f, assignedTeam: e.target.value }))} className="input-field">
                {SUPPORT_TEAMS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="label-text">Explicit Request Description</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Describe the explicitly requested demo support (do not enter real personal or medical data)..."
                className="input-field"
              />
              {error && <p className="mt-1 text-xs text-rose-400">{error}</p>}
            </div>
            <div className="flex justify-end gap-2.5 pt-2">
              <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
              <button type="submit" className="btn-primary">Submit Request</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
