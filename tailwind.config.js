/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          50: '#FBFBF9',
          100: '#F5F4F0',
          200: '#EAE8E1',
          300: '#DBD8CE',
        },
        ink: {
          400: '#8A8F98',
          500: '#5C6370',
          600: '#3D434E',
          700: '#2A2F38',
          800: '#1B1F26',
          900: '#12151A',
        },
        copper: {
          100: '#F7E8DC',
          200: '#EDCDAF',
          300: '#DDA97E',
          400: '#CC8A54',
          500: '#B96F38',
          600: '#9C5A2A',
          700: '#7C4620',
        },
        teal: {
          400: '#3BA99F',
          500: '#2A8A81',
          600: '#1F6E66',
        },
        success: { 500: '#3E8E5A' },
        warning: { 500: '#C9922A' },
        error: { 500: '#C04A3A' },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-dot': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.9s ease both',
        'pulse-dot': 'pulse-dot 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
