import React from 'react';
import { FileDown, FileSpreadsheet, FileJson, CheckCircle2, ShieldAlert, Plane, Bell, Headphones } from 'lucide-react';
import { useAeroNexus } from '../context/AeroNexusContext';
import { exportRecoveryCSV, exportRecoveryJSON, exportRecoveryPDF } from '../utils/reportExport';
import { DemoDisclaimer, PageHeader, RiskBadge, StatusBadge } from '../components/UIPrimitives';

export function ReportsPage() {
  const {
    dashboardStats,
    passengers,
    flights,
    assistance,
    notifications,
    coordinatorRecommendation,
    showToast,
  } = useAeroNexus();

  const highCrit = passengers
    .filter((p) => p.riskLevel === 'CRITICAL' || p.riskLevel === 'HIGH')
    .sort((a, b) => b.riskScore - a.riskScore);
  const approvedRebookings = passengers.filter((p) => p.approvedRebookingFlight);
  const sentNotifs = notifications.filter((n) => n.status === 'Sent (Demo)').length;

  const handlePDF = () => {
    exportRecoveryPDF({ summary: dashboardStats, passengers, assistance, notifications, coordinatorRecommendation });
    showToast('AI Recovery Report PDF downloaded.', 'success');
  };

  const handleCSV = () => {
    exportRecoveryCSV(passengers);
    showToast('Passenger recovery CSV downloaded.', 'success');
  };

  const handleJSON = () => {
    exportRecoveryJSON({
      generatedAt: new Date().toISOString(),
      disclaimer: 'Fictional demo data. Human approval required.',
      dashboardStats,
      coordinatorRecommendation,
      highRiskPassengers: highCrit,
      assistance,
      notificationsCount: notifications.length,
    });
    showToast('JSON report snapshot downloaded.', 'success');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Executive Briefing • Exportable"
        title="AI Recovery Reports"
        description="Structured disruption summary including risk tiers, rebooking proposals, assistance requirements, and notification coverage."
        actions={
          <>
            <button onClick={handleCSV} className="btn-secondary">
              <FileSpreadsheet className="h-4 w-4" /> Export CSV
            </button>
            <button onClick={handleJSON} className="btn-secondary">
              <FileJson className="h-4 w-4" /> Export JSON
            </button>
            <button onClick={handlePDF} className="btn-primary">
              <FileDown className="h-4 w-4" /> Download PDF
            </button>
          </>
        }
      />

      <DemoDisclaimer />

      {/* Printable Report Surface */}
      <div className="glass-card p-6 sm:p-8 space-y-8 border-cyan-400/20">
        <div className="border-b border-slate-800 pb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-cyan-400">AeroNexus Recovery Briefing</div>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">Disruption & Passenger Care Summary</h2>
            <p className="text-xs text-slate-400">Generated {new Date().toLocaleString()} • Simulated Demonstration Dataset</p>
          </div>
          <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-200">
            Human Approval Required
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Affected Passengers', value: dashboardStats.affectedPassengers, icon: ShieldAlert, color: 'text-amber-300' },
            { label: 'Critical / High Risk', value: `${dashboardStats.criticalRisk} / ${dashboardStats.highRisk}`, icon: ShieldAlert, color: 'text-rose-300' },
            { label: 'Rebookings Approved (Demo)', value: approvedRebookings.length, icon: Plane, color: 'text-cyan-300' },
            { label: 'Notifications (Sent/Total)', value: `${sentNotifs} / ${notifications.length}`, icon: Bell, color: 'text-emerald-300' },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.label} className="rounded-xl border border-slate-800 bg-[#060f24]/90 p-4">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Icon className="h-4 w-4 text-cyan-400" /> {m.label}
                </div>
                <div className={`mt-2 font-display text-2xl font-bold ${m.color}`}>{m.value}</div>
              </div>
            );
          })}
        </div>

        {/* Coordinator Recommendation */}
        <div className="rounded-xl border border-cyan-400/25 bg-cyan-400/[0.06] p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            <CheckCircle2 className="h-4 w-4" /> AI Coordinator Recovery Recommendations
          </div>
          <p className="text-sm text-slate-100 leading-relaxed">{coordinatorRecommendation}</p>
        </div>

        {/* Critical & High Risk Table */}
        <div>
          <h3 className="font-display text-lg font-semibold text-white mb-3">Critical & High-Risk Passengers ({highCrit.length})</h3>
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#061026] text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Passenger</th>
                  <th className="px-4 py-3">Flight</th>
                  <th className="px-4 py-3">Conn.</th>
                  <th className="px-4 py-3">Buffer</th>
                  <th className="px-4 py-3">Risk</th>
                  <th className="px-4 py-3">Recovery Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {highCrit.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-mono text-cyan-300">{p.id}</td>
                    <td className="px-4 py-3 font-medium text-white">{p.name}</td>
                    <td className="px-4 py-3 font-mono text-slate-300">{p.flightNumber} (+{p.delayMinutes}m)</td>
                    <td className="px-4 py-3 font-mono text-slate-300">{p.connectingFlight || 'Direct'}</td>
                    <td className="px-4 py-3 font-mono text-amber-300">{p.effectiveBuffer !== null ? `${p.effectiveBuffer}m` : '—'}</td>
                    <td className="px-4 py-3"><RiskBadge level={p.riskLevel} /></td>
                    <td className="px-4 py-3">
                      {p.approvedRebookingFlight ? (
                        <span className="text-emerald-300 font-semibold">Demo → {p.approvedRebookingFlight}</span>
                      ) : (
                        <StatusBadge status={p.status} />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Assistance & Fleet Summary */}
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-[#060f24]/80 p-4 space-y-2">
            <h4 className="font-semibold text-white text-sm flex items-center gap-2">
              <Headphones className="h-4 w-4 text-cyan-400" /> Assistance Requirements Summary
            </h4>
            <div className="text-xs text-slate-300 space-y-1">
              <div>Total Demo Requests: <strong>{assistance.length}</strong></div>
              <div>Pending / Open: <strong className="text-amber-300">{dashboardStats.pendingAssistance}</strong></div>
              <div>Resolved: <strong className="text-emerald-300">{assistance.filter((a) => a.status === 'Resolved').length}</strong></div>
            </div>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#060f24]/80 p-4 space-y-2">
            <h4 className="font-semibold text-white text-sm flex items-center gap-2">
              <Plane className="h-4 w-4 text-cyan-400" /> Alternative Fleet Readiness
            </h4>
            <div className="text-xs text-slate-300 space-y-1">
              <div>Active Flights Monitored: <strong>{flights.filter((f) => !f.isAlternative).length}</strong></div>
              <div>Sample Alternative Schedules: <strong>{flights.filter((f) => f.isAlternative).length}</strong></div>
              <div>Open Demo Seats on Alternatives: <strong className="text-cyan-300">{flights.filter((f) => f.isAlternative).reduce((s, f) => s + f.availableSeats, 0)}</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
