import React from 'react';
import { Orbit } from 'lucide-react';

// A handful of fixed points + connecting lines, evoking a network forming --
// the visual idea of "joining" that ties Login and Sign-Up together.
const NODES = [
  { x: 60, y: 70, r: 3, cls: 'animate-drift-1' },
  { x: 180, y: 40, r: 4, cls: 'animate-drift-2' },
  { x: 260, y: 130, r: 3, cls: 'animate-drift-3' },
  { x: 120, y: 190, r: 5, cls: 'animate-drift-1' },
  { x: 320, y: 60, r: 3, cls: 'animate-drift-2' },
  { x: 230, y: 230, r: 4, cls: 'animate-drift-3' },
  { x: 40, y: 220, r: 3, cls: 'animate-drift-2' },
  { x: 340, y: 200, r: 3, cls: 'animate-drift-1' },
];
const EDGES = [
  [0, 1], [1, 2], [2, 4], [1, 4], [0, 3], [3, 5], [2, 5], [3, 6], [4, 7], [5, 7],
];

export default function AuthLayout({ eyebrow, title, tagline, children }) {
  return (
    <div className="flex min-h-screen w-full bg-mist-100">
      {/* Brand panel */}
      <div className="relative hidden w-full max-w-md flex-col justify-between overflow-hidden bg-ink-950 px-10 py-10 text-mist-100 lg:flex xl:max-w-lg">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-ink-900 via-ink-950 to-ink-900" />
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
          viewBox="0 0 380 320"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="edgeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          {EDGES.map(([a, b], i) => (
            <line
              key={i}
              x1={NODES[a].x}
              y1={NODES[a].y}
              x2={NODES[b].x}
              y2={NODES[b].y}
              stroke="url(#edgeGrad)"
              strokeWidth="1"
            />
          ))}
          {NODES.map((n, i) => (
            <circle
              key={i}
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={i % 2 === 0 ? '#2DD4BF' : '#A78BFA'}
              className={`origin-center animate-pulse-soft ${n.cls}`}
            />
          ))}
        </svg>

        <div className="relative z-10 flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 backdrop-blur">
            <Orbit className="h-5 w-5 text-teal-400" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">Nodeway</span>
        </div>

        <div className="relative z-10 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-400">{eyebrow}</p>
          <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight xl:text-4xl">
            {title}
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-mist-300/80">{tagline}</p>
        </div>

        <p className="relative z-10 text-xs text-mist-300/40">© {new Date().getFullYear()} Nodeway, Inc.</p>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-1 items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-ink-950">
              <Orbit className="h-4 w-4 text-teal-400" />
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-ink-900">Nodeway</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
