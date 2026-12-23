import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  ShieldAlert,
  Cpu,
  RefreshCw,
  MessageSquareCode,
  Bell,
  Headphones,
  Zap,
  FileBarChart2,
  Info,
  Home,
  Menu,
  X,
  RotateCcw,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { AeroNexusLogo } from './AeroNexusLogo';
import { useAeroNexus } from '../context/AeroNexusContext';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home, group: 'Overview' },
  { id: 'dashboard', label: 'Command Dashboard', icon: LayoutDashboard, group: 'Overview' },
  { id: 'passengers', label: 'Passenger Management', icon: Users, group: 'Operations' },
  { id: 'risk-analysis', label: 'Risk Analysis', icon: ShieldAlert, group: 'Operations' },
  { id: 'agents', label: 'AI Agent Control Room', icon: Cpu, group: 'AI Systems' },
  { id: 'rebooking', label: 'Smart Rebooking', icon: RefreshCw, group: 'AI Systems' },
  { id: 'chatbot', label: 'AI Passenger Chatbot', icon: MessageSquareCode, group: 'AI Systems' },
  { id: 'notifications', label: 'Notification Center', icon: Bell, group: 'Care & Comms' },
  { id: 'assistance', label: 'Assistance Center', icon: Headphones, group: 'Care & Comms' },
  { id: 'simulator', label: 'Disruption Simulator', icon: Zap, group: 'Tools' },
  { id: 'reports', label: 'Recovery Reports', icon: FileBarChart2, group: 'Tools' },
  { id: 'about', label: 'About Project', icon: Info, group: 'Tools' },
];

export function AppLayout({ currentPage, onNavigate, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const { dashboardStats, isAgentsRunning, resetSimulation } = useAeroNexus();

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  const groups = ['Overview', 'Operations', 'AI Systems', 'Care & Comms', 'Tools'];

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-4 py-5 border-b border-cyan-400/10">
        <button onClick={() => handleNav('home')} className="text-left focus:outline-none">
          <AeroNexusLogo size={34} showText={!collapsed || isMobile} subtitle={!collapsed || isMobile} />
        </button>
        {isMobile ? (
          <button onClick={() => setMobileOpen(false)} className="text-slate-400 hover:text-white p-1">
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="hidden lg:flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/70 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-4">
        {groups.map((grp) => (
          <div key={grp}>
            {(!collapsed || isMobile) && (
              <div className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                {grp}
              </div>
            )}
            <div className="space-y-1">
              {NAV_ITEMS.filter((item) => item.group === grp).map((item) => {
                const Icon = item.icon;
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    title={collapsed && !isMobile ? item.label : undefined}
                    className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                      active
                        ? 'bg-gradient-to-r from-cyan-400/20 to-blue-500/15 text-cyan-200 border border-cyan-400/35 shadow-glow'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60 border border-transparent'
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-cyan-300' : 'text-slate-400 group-hover:text-cyan-300'}`} />
                    {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                    {(!collapsed || isMobile) && item.id === 'risk-analysis' && dashboardStats.criticalRisk > 0 && (
                      <span className="ml-auto rounded-full bg-rose-500/20 border border-rose-400/40 px-2 py-0.5 text-[10px] font-bold text-rose-300">
                        {dashboardStats.criticalRisk}
                      </span>
                    )}
                    {(!collapsed || isMobile) && item.id === 'agents' && isAgentsRunning && (
                      <span className="ml-auto h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-cyan-400/10 p-3 space-y-2">
        {(!collapsed || isMobile) && (
          <div className="rounded-xl border border-cyan-400/15 bg-cyan-400/5 px-3 py-2.5 text-[11px] text-slate-300">
            <div className="flex items-center gap-1.5 text-cyan-300 font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              Local AI Simulation
            </div>
            <p className="mt-0.5 text-slate-400 leading-snug">Demo data persisted locally. No real bookings modified.</p>
          </div>
        )}
        <button
          onClick={resetSimulation}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-3 py-2 text-xs font-medium text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors"
          title="Reset Demo Data"
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" />
          {(!collapsed || isMobile) && <span>Reset Demo Data</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#040918] text-slate-100">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 border-r border-cyan-400/12 bg-[#060d20]/90 backdrop-blur-xl transition-all duration-300 sticky top-0 h-screen ${
          collapsed ? 'w-[76px]' : 'w-[264px]'
        }`}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-10 w-[270px] max-w-[85vw] bg-[#060d20] border-r border-cyan-400/20 shadow-2xl">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-cyan-400/10 bg-[#050b1c]/85 px-4 sm:px-6 py-3 backdrop-blur-xl">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-lg border border-slate-700/80 p-2 text-slate-300 hover:border-cyan-400/40 hover:text-white"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 truncate">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-medium text-slate-300">Operations Demo Active</span>
              <span className="text-slate-600">|</span>
              <span>Simulated Hub: DEL / BOM / HYD / BLR / MAA / CCU</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-200">
              DEMO DATA
            </span>
            <button
              onClick={() => onNavigate('simulator')}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/20 transition-colors"
            >
              <Zap className="h-3.5 w-3.5" />
              Simulator
            </button>
            <button
              onClick={() => onNavigate('agents')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:brightness-110 transition-all"
            >
              <Cpu className="h-3.5 w-3.5" />
              {isAgentsRunning ? 'Running...' : 'AI Room'}
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto animate-fade-in-up">
          {children}
        </main>
      </div>
    </div>
  );
}
