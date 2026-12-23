import React, { useEffect, useMemo, useState } from 'react';
import { Bell, Copy, Check, Send, Sparkles, Trash2, Edit3, Save } from 'lucide-react';
import { useAeroNexus } from '../context/AeroNexusContext';
import { NOTIFICATION_TYPES } from '../data/seedData';
import { generatePersonalizedNotification } from '../utils/aiEngines';
import { DemoDisclaimer, EmptyState, PageHeader, StatusBadge } from '../components/UIPrimitives';

export function NotificationsPage({ preselectedPassengerId }) {
  const { passengers, flights, notifications, addNotification, updateNotification, deleteNotification, showToast } = useAeroNexus();

  const [paxId, setPaxId] = useState(preselectedPassengerId || passengers[0]?.id || 'PAX-1001');
  useEffect(() => {
    if (preselectedPassengerId) setPaxId(preselectedPassengerId);
  }, [preselectedPassengerId]);
  const [type, setType] = useState(NOTIFICATION_TYPES[0]);
  const [tone, setTone] = useState('Empathetic');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({ subject: '', message: '' });
  const [copiedId, setCopiedId] = useState(null);

  const visible = useMemo(() => {
    return notifications.filter((n) => (filterStatus === 'ALL' ? true : n.status === filterStatus));
  }, [notifications, filterStatus]);

  const handleGenerate = () => {
    const pax = passengers.find((p) => p.id === paxId);
    if (!pax) return;
    const flight = flights.find((f) => f.flightNumber === pax.flightNumber);
    const note = generatePersonalizedNotification(pax, flight, type, tone);
    addNotification(note);
  };

  const handleCopy = async (note) => {
    const text = `${note.subject}\n\n${note.message}\n\nNext Step: ${note.nextStep}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored
    }
    setCopiedId(note.id);
    showToast('Notification copied to clipboard.', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditDraft({ subject: note.subject, message: note.message });
  };

  const saveEdit = (id) => {
    updateNotification(id, editDraft);
    setEditingId(null);
    showToast('Notification message updated.', 'success');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Personalized Communications • Demo Queue"
        title="Notification Center"
        description="Generate, preview, edit, copy, and mark personalized passenger recovery alerts as sent in the demonstration."
      />

      <DemoDisclaimer compact />

      {/* Generator Card */}
      <div className="glass-card p-6 border-cyan-400/25">
        <h2 className="font-display text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-cyan-400" /> AI Notification Generator
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 items-end">
          <div>
            <label className="label-text">Passenger</label>
            <select value={paxId} onChange={(e) => setPaxId(e.target.value)} className="input-field">
              {passengers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.flightNumber} — {p.riskLevel})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-text">Notification Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)} className="input-field">
              {NOTIFICATION_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-text">Message Tone</label>
            <select value={tone} onChange={(e) => setTone(e.target.value)} className="input-field">
              <option value="Empathetic">Empathetic</option>
              <option value="Formal">Formal</option>
              <option value="Concise">Concise</option>
            </select>
          </div>
          <button onClick={handleGenerate} className="btn-primary w-full">
            <Sparkles className="h-4 w-4" /> Generate Message
          </button>
        </div>
      </div>

      {/* Queue Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-lg font-semibold text-white">Notification Queue ({visible.length})</h2>
        <div className="flex gap-2">
          {['ALL', 'Draft', 'Sent (Demo)'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                filterStatus === st
                  ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                  : 'border-slate-700/70 bg-slate-900/60 text-slate-400 hover:text-white'
              }`}
            >
              {st === 'ALL' ? 'All' : st}
            </button>
          ))}
        </div>
      </div>

      {/* Queue List */}
      {visible.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications in this view"
          description="Generate a personalized alert above or switch the status filter."
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {visible.map((note) => {
            const isEditing = editingId === note.id;
            return (
              <div key={note.id} className="glass-card p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-cyan-300 font-semibold">{note.flightNumber}</span>
                        <span className="text-[11px] rounded-full border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-slate-300">
                          {note.type}
                        </span>
                      </div>
                      <div className="mt-1 text-sm font-bold text-white">{note.passengerName}</div>
                    </div>
                    <StatusBadge status={note.status} />
                  </div>

                  {isEditing ? (
                    <div className="space-y-2">
                      <input
                        value={editDraft.subject}
                        onChange={(e) => setEditDraft((d) => ({ ...d, subject: e.target.value }))}
                        className="input-field !text-xs font-semibold"
                      />
                      <textarea
                        rows={4}
                        value={editDraft.message}
                        onChange={(e) => setEditDraft((d) => ({ ...d, message: e.target.value }))}
                        className="input-field !text-xs"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="text-xs font-semibold text-cyan-200">{note.subject}</div>
                      <p className="text-xs text-slate-300 leading-relaxed rounded-xl border border-slate-800 bg-[#050c1d] p-3">
                        {note.message}
                      </p>
                    </>
                  )}

                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="rounded-lg bg-slate-900/70 p-2 border border-slate-800/80">
                      <span className="text-slate-500 block">Disruption Reason</span>
                      <span className="text-slate-300">{note.reason}</span>
                    </div>
                    <div className="rounded-lg bg-slate-900/70 p-2 border border-slate-800/80">
                      <span className="text-slate-500 block">Recommended Next Step</span>
                      <span className="text-cyan-200">{note.nextStep}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800">
                  <div className="flex flex-wrap gap-2">
                    {isEditing ? (
                      <button onClick={() => saveEdit(note.id)} className="btn-primary !py-1.5 !px-3 !text-xs">
                        <Save className="h-3.5 w-3.5" /> Save
                      </button>
                    ) : (
                      <button onClick={() => startEdit(note)} className="btn-secondary !py-1.5 !px-3 !text-xs">
                        <Edit3 className="h-3.5 w-3.5" /> Edit
                      </button>
                    )}
                    <button onClick={() => handleCopy(note)} className="btn-secondary !py-1.5 !px-3 !text-xs">
                      {copiedId === note.id ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedId === note.id ? 'Copied' : 'Copy'}
                    </button>
                    <button
                      onClick={() => deleteNotification(note.id)}
                      className="rounded-xl border border-rose-400/25 px-2.5 py-1.5 text-xs text-rose-300 hover:bg-rose-500/15"
                      title="Delete notification"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {note.status !== 'Sent (Demo)' && (
                    <button
                      onClick={() => {
                        updateNotification(note.id, { status: 'Sent (Demo)' });
                        showToast(`Marked alert for ${note.passengerName} as Sent (Demo).`, 'success');
                      }}
                      className="btn-primary !py-1.5 !px-3 !text-xs"
                    >
                      <Send className="h-3.5 w-3.5" /> Mark Sent (Demo)
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
