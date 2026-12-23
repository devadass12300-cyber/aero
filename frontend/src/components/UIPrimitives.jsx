import React from 'react';

const RISK_STYLES = {
  CRITICAL: 'border-rose-400/40 bg-rose-500/15 text-rose-300',
  HIGH: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
  MEDIUM: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
  LOW: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
};

const STATUS_STYLES = {
  'Missed Connection': 'border-rose-400/35 bg-rose-500/15 text-rose-300',
  'At Risk': 'border-amber-400/35 bg-amber-500/15 text-amber-300',
  Affected: 'border-orange-400/35 bg-orange-500/15 text-orange-300',
  'Rebooked (Demo)': 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
  Assisted: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
  Resolved: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
  'On Time': 'border-blue-400/35 bg-blue-500/15 text-blue-200',
  Delayed: 'border-amber-400/35 bg-amber-500/15 text-amber-300',
  Cancelled: 'border-rose-400/40 bg-rose-500/20 text-rose-200',
  'Gate Changed': 'border-violet-400/35 bg-violet-500/15 text-violet-200',
  'In Progress': 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
  Pending: 'border-amber-400/35 bg-amber-500/15 text-amber-300',
  Running: 'border-cyan-400/50 bg-cyan-400/20 text-cyan-200 animate-pulse',
  Completed: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
  'Awaiting Approval': 'border-amber-400/40 bg-amber-500/15 text-amber-200',
  Idle: 'border-slate-600/50 bg-slate-700/30 text-slate-300',
  Draft: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
  'Sent (Demo)': 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
};

export function RiskBadge({ level }) {
  const cls = RISK_STYLES[level] || RISK_STYLES.LOW;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${cls}`}>
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          level === 'CRITICAL'
            ? 'bg-rose-400 animate-pulse'
            : level === 'HIGH'
            ? 'bg-amber-400'
            : level === 'MEDIUM'
            ? 'bg-cyan-400'
            : 'bg-emerald-400'
        }`}
      />
      {level}
    </span>
  );
}

export function StatusBadge({ status }) {
  const cls = STATUS_STYLES[status] || 'border-slate-600/50 bg-slate-700/30 text-slate-300';
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${cls}`}>
      {status}
    </span>
  );
}

export function StatCard({ title, value, subtitle, icon: Icon, accent = 'cyan', onClick }) {
  const accentMap = {
    cyan: 'from-cyan-400/20 to-blue-500/10 text-cyan-300 border-cyan-400/25',
    blue: 'from-blue-500/20 to-indigo-500/10 text-blue-300 border-blue-400/25',
    rose: 'from-rose-500/20 to-orange-500/10 text-rose-300 border-rose-400/25',
    amber: 'from-amber-500/20 to-orange-500/10 text-amber-300 border-amber-400/25',
    emerald: 'from-emerald-500/20 to-cyan-500/10 text-emerald-300 border-emerald-400/25',
    violet: 'from-violet-500/20 to-blue-500/10 text-violet-300 border-violet-400/25',
  };

  return (
    <div
      onClick={onClick}
      className={`glass-card-hover p-5 flex flex-col justify-between gap-3 ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</p>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight text-white">{value}</p>
        </div>
        {Icon && (
          <div className={`flex h-11 w-11 items-center justify-center rounded-xl border bg-gradient-to-br ${accentMap[accent]}`}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
    </div>
  );
}

export function PageHeader({ title, description, badge, actions }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {badge && (
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            {badge}
          </div>
        )}
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">{title}</h1>
        {description && <p className="mt-1 text-sm text-slate-400 max-w-2xl">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}

export function DemoDisclaimer({ compact = false }) {
  return (
    <div
      className={`rounded-xl border border-amber-400/25 bg-amber-500/5 text-amber-200/90 ${
        compact ? 'px-3 py-1.5 text-[11px]' : 'px-4 py-2.5 text-xs'
      } flex items-center gap-2`}
    >
      <span className="inline-block h-2 w-2 rounded-full bg-amber-400 shrink-0" />
      <span>
        <strong>Demo Simulation Mode:</strong> Fictional airport & passenger data only. All recovery & rebooking actions require human operator approval.
      </span>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="glass-card p-10 text-center flex flex-col items-center justify-center gap-3">
      {Icon && (
        <div className="h-12 w-12 rounded-2xl border border-cyan-400/25 bg-cyan-400/10 flex items-center justify-center text-cyan-300">
          <Icon className="h-6 w-6" />
        </div>
      )}
      <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
      <p className="text-sm text-slate-400 max-w-md">{description}</p>
      {action}
    </div>
  );
}
