import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        'primary': {
          50: '#E8E7F8',
          100: '#D1CFF1',
          200: '#A3A0E3',
          300: '#7570D5',
          400: '#6366F1', // hover
          500: '#4F46E5', // main
          600: '#3F3AC7',
          700: '#2F2EA9',
          800: '#1F238B',
          900: '#0F186D',
        },
        // Secondary Colors
        'secondary': {
          50: '#FEF7E8',
          100: '#FDEFD1',
          200: '#FBDFA3',
          300: '#F9CF75',
          400: '#FCD34D', // hover
          500: '#FBBF24', // main
          600: '#DABA1A',
          700: '#B8B510',
          800: '#969006',
          900: '#744B00',
        },
        // Neutral Colors
        'neutral': {
          50: '#F9FAFB',
          100: '#F3F4F6', // general background
          150: '#EBEBF0',
          200: '#E5E7EB', // AI bubble background
          300: '#D1D5DB', // borders
          400: '#9CA3AF',
          500: '#6B7280', // secondary text
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827', // main text
        },
        // Status Colors
        'success': '#10B981',
        'warning': '#F59E0B',
        'error': '#EF4444',
        'info': '#3B82F6',
      },
      backgroundColor: {
        'user-bubble': '#4F46E5',
        'ai-bubble': '#E5E7EB',
        'main': '#F3F4F6',
      },
      textColor: {
        'primary': '#111827',
        'secondary': '#6B7280',
        'inverse': '#FFFFFF',
      },
      borderColor: {
        'light': '#D1D5DB',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'sm': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        'card': '0 2px 8px rgba(79, 70, 229, 0.1)',
        'card-hover': '0 4px 12px rgba(79, 70, 229, 0.15)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '24px',
        '3xl': '32px',
      },
      fontSize: {
        'xs': ['12px', { lineHeight: '16px', fontWeight: '400' }],
        'sm': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        'base': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'lg': ['18px', { lineHeight: '28px', fontWeight: '500' }],
        'xl': ['20px', { lineHeight: '28px', fontWeight: '600' }],
        '2xl': ['24px', { lineHeight: '32px', fontWeight: '700' }],
        '3xl': ['30px', { lineHeight: '36px', fontWeight: '700' }],
        '4xl': ['36px', { lineHeight: '44px', fontWeight: '700' }],
      },
      fontFamily: {
        'sans': ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', '"Fira Sans"', '"Droid Sans"', '"Helvetica Neue"', 'sans-serif'],
      },
      animation: {
        'pulse-custom': 'pulse-custom 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-in': 'slide-in 0.3s ease',
        'fade-in': 'fade-in 0.3s ease',
        'bounce-soft': 'bounce-soft 1s infinite',
      },
      keyframes: {
        'pulse-custom': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.7' },
        },
        'slide-in': {
          'from': { opacity: '0', transform: 'translateY(10px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
