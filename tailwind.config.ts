import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#FAF6F0',
          100: '#F4EDE2',
          200: '#EAE0D0',
          300: '#D9C9B2',
          400: '#BEA688',
        },
        iron: {
          700: '#443B34',
          800: '#2E2723',
          900: '#1E1916',
          950: '#14100E',
        },
        rust: {
          400: '#C86442',
          500: '#B4532A',
          600: '#9A3F24',
          700: '#7C2D12',
          800: '#5C210D',
        },
        brass: {
          300: '#D8B376',
          400: '#C49A5B',
          500: '#B68642',
          600: '#8C6239',
        },
        patina: {
          500: '#4F6D5A',
          600: '#3D5647',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'workshop-grid':
          'linear-gradient(to right, rgba(140, 98, 57, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(140, 98, 57, 0.08) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};

export default config;
