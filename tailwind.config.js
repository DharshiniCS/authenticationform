/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#070B14',
          900: '#0B1120',
          800: '#131B2E',
          700: '#1C2740',
          600: '#2A3757',
        },
        mist: {
          100: '#F6F7FB',
          200: '#EBEDF5',
          300: '#D8DCE8',
        },
        teal: {
          400: '#2DD4BF',
          500: '#14B8A6',
        },
        violet: {
          400: '#A78BFA',
          500: '#8B5CF6',
        },
        amber: {
          400: '#FBBF24',
        },
        coral: {
          500: '#F1615C',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(-12px) scale(0.96)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'toast-out': {
          '0%': { opacity: '1', transform: 'translateY(0) scale(1)' },
          '100%': { opacity: '0', transform: 'translateY(-8px) scale(0.96)' },
        },
        'drift': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(6px, -8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        'shake': {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px)' },
          '75%': { transform: 'translateX(4px)' },
        },
      },
      animation: {
        'toast-in': 'toast-in 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'toast-out': 'toast-out 0.2s ease-in forwards',
        'drift-1': 'drift 7s ease-in-out infinite',
        'drift-2': 'drift 9s ease-in-out infinite 1s',
        'drift-3': 'drift 11s ease-in-out infinite 2s',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        shake: 'shake 0.35s ease-in-out',
      },
    },
  },
  plugins: [],
};
