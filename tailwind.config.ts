import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans:    ['var(--font-sans, "Atkinson Hyperlegible")', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display, "Plus Jakarta Sans")', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        'warm-bg':    '#F5F2F7',
        'bg-surface': '#FAF8FB',
        action:       { DEFAULT: '#5B3F8C', hover: '#48306F', wash: '#F3EEF9' },
        slate:        { DEFAULT: '#6E6290', hover: '#5E5480' },
        sage:         '#B5C4B0',
        'text-dark':  '#2E2443',
        'text-muted': '#5A5068',
        'border-warm': '#E2DCE8',
      },
      boxShadow: {
        soft: '0 1px 3px 0 rgba(0,0,0,0.05), 0 1px 2px 0 rgba(0,0,0,0.03)',
      },
    },
  },
  plugins: [],
} satisfies Config;
