import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useAeroNexus } from '../context/AeroNexusContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useAeroNexus();
  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100%-2.5rem)]">
      {toasts.map((t) => {
        const icon =
          t.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          ) : t.type === 'warning' || t.type === 'error' ? (
            <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />
          ) : (
            <Info className="h-4 w-4 text-cyan-400 shrink-0" />
          );
        const border =
          t.type === 'success'
            ? 'border-emerald-400/35'
            : t.type === 'error'
            ? 'border-rose-400/40'
            : 'border-cyan-400/35';

        return (
          <div
            key={t.id}
            className={`animate-fade-in-up flex items-center gap-3 rounded-xl border ${border} bg-[#071128]/95 px-4 py-3 text-sm text-slate-100 shadow-glow backdrop-blur-xl`}
          >
            {icon}
            <span className="flex-1 leading-snug">{t.message}</span>
            <button
              onClick={() => dismissToast(t.id)}
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
