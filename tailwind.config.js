/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter', 'sans-serif'],
        'heading': ['Montserrat', 'Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f6fafd',
          100: '#eaf2fa',
          200: '#d6e4f4',
          300: '#b3cbe6',
          400: '#7fa7d6',
          500: '#4177b7',
          600: '#2d5c99',
          700: '#23487a',
          800: '#1a355c',
          900: '#13243d',
        },
        accent: {
          50: '#f7fafc',
          100: '#e3e8ee',
          200: '#cfd8e6',
          300: '#b1bfcf',
          400: '#8fa3b6',
          500: '#6c879c',
          600: '#4e6b80',
          700: '#395366',
          800: '#2a3c4d',
          900: '#1a2533',
        },
        success: {
          500: '#4ade80',
        },
        error: {
          500: '#ef4444',
        },
        white: '#ffffff',
        black: '#111827',
      },
      borderRadius: {
        'lg': '1rem',
        'xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 2px 12px 0 rgba(41, 65, 97, 0.08)',
        'card': '0 4px 24px 0 rgba(41, 65, 97, 0.12)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle, var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'pattern': "url('https://www.transparenttextures.com/patterns/cubes.png')",
      },
    },
  },
  plugins: [],
};