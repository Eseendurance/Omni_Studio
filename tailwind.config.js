/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        cream: {
          50: '#FFFFFF',
          100: '#FDFBF7',
          200: '#F7F4EC',
          300: '#EFECE2',
          400: '#E5E1D5',
        },
        coral: {
          50: '#FFF5F2',
          100: '#FFE8E2',
          200: '#FFD1C5',
          300: '#FFB09E',
          400: '#FF886E',
          500: '#FF6B4A', // Primary CTA
          600: '#E85230',
          700: '#C23A1B',
          800: '#9C2B14',
          900: '#7A2210',
        },
        charcoal: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B', // Secondary Typography
          900: '#0F172A',
          950: '#020617',
        },
        warmAmber: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          500: '#F59E0B',
          600: '#D97706',
        },
        warmEmerald: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          500: '#10B981',
          600: '#059669',
        },
      },
      boxShadow: {
        'warm-sm': '0 1px 2px 0 rgba(30, 41, 59, 0.04), 0 1px 3px 0 rgba(255, 107, 74, 0.05)',
        'warm-md': '0 4px 12px -2px rgba(30, 41, 59, 0.06), 0 2px 6px -1px rgba(255, 107, 74, 0.08)',
        'warm-lg': '0 12px 28px -4px rgba(30, 41, 59, 0.08), 0 6px 16px -2px rgba(255, 107, 74, 0.12)',
        'warm-xl': '0 20px 40px -6px rgba(30, 41, 59, 0.1), 0 10px 20px -3px rgba(255, 107, 74, 0.15)',
        'coral-glow': '0 8px 24px -4px rgba(255, 107, 74, 0.35)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
};

