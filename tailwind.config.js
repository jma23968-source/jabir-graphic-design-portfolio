/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // ── CV Personal Brand Color System ──
        'evergreen':       'rgb(var(--brand-evergreen) / <alpha-value>)',
        'evergreen-deep':  'rgb(var(--brand-evergreen-deep) / <alpha-value>)',
        'evergreen-night': 'rgb(var(--brand-evergreen-night) / <alpha-value>)',
        'evergreen-light': 'rgb(var(--brand-evergreen-light) / <alpha-value>)',
        'evergreen-muted': 'rgb(var(--brand-evergreen-muted) / <alpha-value>)',
        'ivory':           'rgb(var(--brand-ivory) / <alpha-value>)',
        'ivory-soft':      'rgb(var(--brand-ivory-soft) / <alpha-value>)',
        'ivory-muted':     'rgb(var(--brand-ivory-muted) / <alpha-value>)',
        'gold':            'rgb(var(--brand-gold) / <alpha-value>)',
        'gold-deep':       'rgb(var(--brand-gold-deep) / <alpha-value>)',
        'gold-readable':   'rgb(var(--brand-gold-readable) / <alpha-value>)',
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        display: ['Sora', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'evergreen-sm': '0 4px 16px rgb(var(--brand-evergreen-deep) / 0.08)',
        'evergreen-md': '0 12px 32px rgb(var(--brand-evergreen-deep) / 0.14)',
        'evergreen-lg': '0 20px 52px rgb(var(--brand-evergreen-deep) / 0.35)',
        'glass-dark':   '0 10px 32px rgb(var(--brand-evergreen-deep) / 0.32), inset 0 1px 0 rgb(var(--brand-ivory) / 0.12)',
        'glass-light':  '0 10px 30px rgb(var(--brand-evergreen) / 0.08), inset 0 1px 0 rgb(var(--brand-ivory) / 0.7)',
      },
    },
  },
  plugins: [],
};
