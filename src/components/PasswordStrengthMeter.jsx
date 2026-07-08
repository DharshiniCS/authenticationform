import React from 'react';
import { getPasswordStrength } from '../utils/validators';

const COLORS = ['bg-mist-300', 'bg-coral-500', 'bg-amber-400', 'bg-amber-400', 'bg-teal-500', 'bg-teal-400'];

export default function PasswordStrengthMeter({ password }) {
  if (!password) return null;
  const { score, label, checks } = getPasswordStrength(password);

  return (
    <div className="flex flex-col gap-1.5 pt-0.5">
      <div className="flex gap-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              i < score ? COLORS[score] : 'bg-mist-300'
            }`}
          />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wide text-ink-600/60">{label}</span>
        <span className="text-[11px] text-ink-600/50">
          {Object.values(checks).filter(Boolean).length}/5 requirements
        </span>
      </div>
    </div>
  );
}
