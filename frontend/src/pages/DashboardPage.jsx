import React from 'react';
import {
  Users,
  AlertTriangle,
  ShieldAlert,
  PlaneLanding,
  CheckCircle2,
  Clock,
  Cpu,
  Zap,
  ArrowRight,
  Play,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  AreaChart,
  Area,
  Legend,
} from 'recharts';
import { useAeroNexus } from '../context/AeroNexusContext';
import { DemoDisclaimer, PageHeader, RiskBadge, StatCard, StatusBadge } from '../components/UIPrimitives';

const RISK_COLORS = {
  CRITICAL: '#fb7185',
  HIGH: '#fbbf24',
  MEDIUM: '#22d3ee',
  LOW: '#34d399',
};

const tooltipStyle = {
  backgroundColor: '#071128',
  border: '1px solid rgba(34,211,238,0.28)',
  borderRadius: '12px',
  color: '#e2e8f0',
  fontSize: '12px',
};

export function DashboardPage({ onNavigate }) {
  const {
    dashboardStats,
    flights,
    passengers,
    alerts,
    agents,
    recoveryTrend,
    runMultiAgentAnalysis,
    isAgentsRunning,
    lastAnalysisTime,
  } = useAeroNexus();

  const riskChartData = Object.entries(dashboardStats.riskDistribution).map(([name, value]) => ({
    name,
    value,
    color: RISK_COLORS[name],
  }));

  const activeFlights = flights.filter((f) => !f.isAlternative);
  const flightAnalyticsData = activeFlights.map((f) => ({
    flight: f.flightNumber,
    delay: f.delayMinutes,
    passengers: passengers.filter((p) => p.flightNumber === f.flightNumber).length,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Command Center • Live Demo State"
        title="Airport Passenger Recovery Dashboard"
        description="Real-time overview of disrupted flights, connection risk distribution, recovery progress, and AI agent activity."
        actions={
          <>
            <button onClick={() => onNavigate('simulator')} className="btn-secondary">
              <Zap className="h-4 w-4" /> Simulate Disruption
            </button>
            <button
              onClick={() => runMultiAgentAnalysis()}
              disabled={isAgentsRunning}
              className="btn-primary"
            >
              <Play className="h-4 w-4" />
              {isAgentsRunning ? 'Running Agents...' : 'Run AI Analysis'}
            </button>
          </>
        }
      />

      <DemoDisclaimer />

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          title="Total Passengers"
          value={dashboardStats.totalPassengers}
          subtitle="Monitored demo records"
          icon={Users}
          accent="blue"
          onClick={() => onNavigate('passengers')}
        />
        <StatCard
          title="Affected"
          value={dashboardStats.affectedPassengers}
          subtitle="Impacted by disruptions"
          icon={AlertTriangle}
          accent="amber"
          onClick={() => onNavigate('passengers')}
        />
        <StatCard
          title="Critical Risk"
          value={dashboardStats.criticalRisk}
          subtitle="Score ≥ 75 / 100"
          icon={ShieldAlert}
          accent="rose"
          onClick={() => onNavigate('risk-analysis')}
        />
        <StatCard
          title="Missed Conn. Risk"
          value={dashboardStats.missedConnections}
          subtitle="Buffer < 30 min"
          icon={PlaneLanding}
          accent="rose"
          onClick={() => onNavigate('rebooking')}
        />
        <StatCard
          title="Assisted / Demo"
          value={dashboardStats.assistedCount}
          subtitle="Approved or assisted"
          icon={CheckCircle2}
          accent="emerald"
          onClick={() => onNavigate('rebooking')}
        />
        <StatCard
          title="Pending Assist."
          value={dashboardStats.pendingAssistance}
          subtitle="Open care requests"
          icon={Clock}
          accent="violet"
          onClick={() => onNavigate('assistance')}
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card p-5 lg:col-span-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">Passenger Risk Distribution</h2>
              <p className="text-xs text-slate-400">Explainable classification across all demo itineraries</p>
            </div>
            <button onClick={() => onNavigate('risk-analysis')} className="text-xs font-medium text-cyan-300 hover:text-cyan-200 flex items-center gap-1">
              Details <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={riskChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={58} outerRadius={88} paddingAngle={4}>
                  {riskChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} stroke="rgba(4,9,24,0.8)" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: '12px', color: '#cbd5e1' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-5 lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">Flight Disruption Analytics</h2>
              <p className="text-xs text-slate-400">Simulated delay duration (min) per active flight</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={flightAnalyticsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="flight" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="delay" name="Delay (min)" fill="#22d3ee" radius={[6, 6, 0, 0]} />
                <Bar dataKey="passengers" name="Passengers" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recovery Trend + Alerts + AI Agents */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-card p-5 lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">Passenger Recovery Progress</h2>
              <p className="text-xs text-slate-400">Affected vs assisted trends (updates after simulations)</p>
            </div>
          </div>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={recoveryTrend}>
                <defs>
                  <linearGradient id="affGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="assGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="affected" name="Affected" stroke="#fbbf24" fill="url(#affGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="assisted" name="Assisted / Rebooked" stroke="#22d3ee" fill="url(#assGrad)" strokeWidth={2} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-5 lg:col-span-5 flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-lg font-semibold text-white">Recent Disruption Alerts</h2>
            <button onClick={() => onNavigate('simulator')} className="text-xs font-medium text-cyan-300 hover:text-cyan-200">
              Simulate +
            </button>
          </div>
          <div className="space-y-2.5 overflow-y-auto max-h-[240px] pr-1">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                onClick={() => onNavigate('passengers')}
                className="cursor-pointer rounded-xl border border-slate-700/60 bg-[#060f24]/80 p-3 hover:border-cyan-400/35 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <RiskBadge level={alert.severity} />
                    <span className="font-mono text-xs font-semibold text-cyan-300">{alert.flightNumber}</span>
                  </div>
                  <span className="text-[11px] text-slate-500">{alert.time}</span>
                </div>
                <div className="mt-1.5 text-sm font-medium text-white">{alert.title}</div>
                <p className="text-xs text-slate-400 mt-0.5">{alert.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live AI Agent Status Bar */}
      <div className="glass-card p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <Cpu className="h-5 w-5 text-cyan-400" />
            <div>
              <h2 className="font-display text-lg font-semibold text-white">AI Agent Activity Snapshot</h2>
              <p className="text-xs text-slate-400">
                {lastAnalysisTime ? `Last local analysis completed at ${lastAnalysisTime}` : 'Click Run AI Analysis to activate all 7 agents'}
              </p>
            </div>
          </div>
          <button onClick={() => onNavigate('agents')} className="btn-secondary !py-2 !px-3.5 !text-xs">
            Open Control Room <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {agents.map((a) => (
            <div key={a.id} className="rounded-xl border border-slate-700/60 bg-[#060f24]/80 p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-[10px] text-cyan-400">{a.id}</span>
                <StatusBadge status={a.status} />
              </div>
              <div className="text-xs font-semibold text-white leading-tight">{a.shortName}</div>
              <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
                  style={{ width: `${a.progress}%` }}
                />
              </div>
              <div className="text-[11px] text-slate-400 truncate">{a.outputSummary || 'Ready'}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
