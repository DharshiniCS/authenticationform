import React from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

const STYLES = {
  success: {
    icon: CheckCircle2,
    ring: 'ring-teal-400/30',
    iconColor: 'text-teal-500',
    bar: 'bg-teal-500',
  },
  error: {
    icon: AlertCircle,
    ring: 'ring-coral-500/30',
    iconColor: 'text-coral-500',
    bar: 'bg-coral-500',
  },
  warning: {
    icon: AlertTriangle,
    ring: 'ring-amber-400/30',
    iconColor: 'text-amber-500',
    bar: 'bg-amber-400',
  },
  info: {
    icon: Info,
    ring: 'ring-violet-400/30',
    iconColor: 'text-violet-500',
    bar: 'bg-violet-500',
  },
};

export default function ToastContainer({ toasts, onDismiss }) {
  return (
    <div
      className="fixed top-4 right-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 sm:w-full"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((t) => {
        const cfg = STYLES[t.type] || STYLES.info;
        const Icon = cfg.icon;
        return (
          <div
            key={t.id}
            role="status"
            className={`relative flex items-start gap-3 overflow-hidden rounded-xl bg-white px-4 py-3 shadow-lg ring-1 ${cfg.ring} ${
              t.closing ? 'animate-toast-out' : 'animate-toast-in'
            }`}
          >
            <span className={`absolute inset-y-0 left-0 w-1 ${cfg.bar}`} />
            <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${cfg.iconColor}`} />
            <p className="flex-1 text-sm font-medium leading-snug text-ink-900">{t.message}</p>
            <button
              onClick={() => onDismiss(t.id)}
              className="mt-0.5 shrink-0 rounded-md p-0.5 text-ink-600/60 transition hover:bg-mist-200 hover:text-ink-900"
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
