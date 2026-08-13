import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './sections/**/*.{ts,tsx}',
    './animations/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './constants/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        ink: '#FFFFFF',
        charcoal: '#F7F7F5',
        pearl: '#111111',
        muted: '#5F5F5F',
        border: 'rgba(0,0,0,.10)',
        accent: '#000000'
      },
      fontFamily: {
        serif: ['var(--font-editorial)', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['var(--font-sans)', 'Inter', 'Helvetica Neue', 'Arial', 'sans-serif']
      },
      letterSpacing: {
        luxury: '.12em'
      },
      screens: {
        xs: '420px'
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(.16,1,.3,1)'
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      },
      animation: {
        shimmer: 'shimmer 1.6s infinite',
        marquee: 'marquee 28s linear infinite'
      }
    }
  },
  plugins: []
};

export default config;
