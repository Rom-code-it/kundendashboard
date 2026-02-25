import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        board: { bg: '#F5F5F7' },
        column: {
          bg: '#EBEBEB',
          pink: '#FF6B9D',
          yellow: '#FFB800',
          blue: '#0071E3',
          gray: '#6E6E73',
        },
        primary: '#0071E3',
        card: { bg: '#FFFFFF' },
      },
      borderRadius: {
        card: '12px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 4px 12px rgba(0,0,0,0.12)',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      transitionDuration: {
        fast: '150ms',
      },
    },
  },
  plugins: [],
};

export default config;
