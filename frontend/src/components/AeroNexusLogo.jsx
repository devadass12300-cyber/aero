import React from 'react';

export function AeroNexusLogo({ size = 36, showText = true, subtitle = false }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className="relative flex items-center justify-center rounded-xl border border-cyan-400/35 bg-gradient-to-br from-cyan-400/15 via-blue-500/15 to-navy-900 shadow-glow"
        style={{ width: size, height: size }}
      >
        <svg viewBox="0 0 40 40" className="w-[78%] h-[78%]" fill="none">
          <defs>
            <linearGradient id="aeroLogoGrad" x1="0" y1="0" x2="40" y2="40">
              <stop offset="0%" stopColor="#00e5ff" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
          {/* AI network orbital ring */}
          <circle cx="20" cy="20" r="15" stroke="url(#aeroLogoGrad)" strokeWidth="1.4" strokeDasharray="4 3" opacity="0.7" />
          {/* Network nodes */}
          <circle cx="8" cy="14" r="2.2" fill="#00e5ff" />
          <circle cx="32" cy="14" r="2.2" fill="#3b82f6" />
          <circle cx="20" cy="34" r="2.2" fill="#22d3ee" />
          <path d="M10 15L20 20L30 15M20 20V32" stroke="#22d3ee" strokeWidth="1.1" opacity="0.55" />
          {/* Modern aircraft silhouette */}
          <path
            d="M20 6L23.2 15.5L32.5 21.5L32.5 24L22.8 20.5L22.2 27.5L25.5 30V31.8L20 30L14.5 31.8V30L17.8 27.5L17.2 20.5L7.5 24V21.5L16.8 15.5L20 6Z"
            fill="url(#aeroLogoGrad)"
          />
        </svg>
      </div>
      {showText && (
        <div className="leading-tight">
          <div className="font-display text-lg font-bold tracking-tight text-white">
            Aero<span className="text-cyan-400">Nexus</span>
          </div>
          {subtitle && (
            <div className="text-[10px] font-medium tracking-wider text-cyan-200/70 uppercase">
              AI Airport Recovery
            </div>
          )}
        </div>
      )}
    </div>
  );
}
