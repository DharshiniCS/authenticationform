import React from 'react';

export default function FormField({
  id,
  label,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder,
  autoComplete,
  rightSlot,
  eyebrow,
}) {
  const showError = touched && error;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium text-ink-800">
          {label}
        </label>
        {eyebrow && (
          <span className="font-mono text-[11px] uppercase tracking-wide text-ink-600/50">{eyebrow}</span>
        )}
      </div>
      <div className={`relative ${showError ? 'animate-shake' : ''}`}>
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!showError}
          aria-describedby={showError ? `${id}-error` : undefined}
          className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-600/40 transition
            focus:outline-none focus:ring-2 focus:ring-offset-0
            ${
              showError
                ? 'border-coral-500/60 focus:border-coral-500 focus:ring-coral-500/20'
                : 'border-mist-300 focus:border-teal-500 focus:ring-teal-400/25'
            }
            ${rightSlot ? 'pr-10' : ''}`}
        />
        {rightSlot && <div className="absolute inset-y-0 right-0 flex items-center pr-3">{rightSlot}</div>}
      </div>
      <div className="min-h-[1.1rem]">
        {showError && (
          <p id={`${id}-error`} className="text-xs font-medium text-coral-500">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
