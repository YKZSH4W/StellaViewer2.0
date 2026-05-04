/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#2DD4BF',
          greenDark: '#0D9488',
          greenLight: '#5EEAD4',
        },
        dark: {
          bg: '#0D1117',
          card: '#161B22',
          border: '#21262D',
          text: '#C9D1D9',
          muted: '#8B949E',
        },
        light: {
          bg: '#F8FAFC',
          card: '#FFFFFF',
          border: '#E2E8F0',
          text: '#1E293B',
          muted: '#64748B',
        },
        status: {
          healthy: '#10B981',
          risk: '#F59E0B',
          critical: '#EF4444',
          inactive: '#6B7280',
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
