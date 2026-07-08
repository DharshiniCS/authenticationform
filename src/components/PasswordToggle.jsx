import React from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function PasswordToggle({ visible, onToggle, label = 'password' }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      tabIndex={-1}
      aria-label={visible ? `Hide ${label}` : `Show ${label}`}
      className="rounded-md p-1 text-ink-600/50 transition hover:text-ink-800"
    >
      {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
    </button>
  );
}
