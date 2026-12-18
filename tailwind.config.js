/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef4fb',
          100: '#d9e6f5',
          200: '#b3cde9',
          300: '#7fa8d8',
          400: '#4a7ec2',
          500: '#2b5fa5',
          600: '#1d4a86',
          700: '#163a6b',
          800: '#0f2b50',
          900: '#0a1d38',
          950: '#061224',
        },
        accent: {
          50: '#fff4ec',
          100: '#ffe6d4',
          200: '#ffc9a8',
          300: '#ffa470',
          400: '#ff7c38',
          500: '#f96412',
          600: '#e44d0b',
          700: '#bc390c',
          800: '#953011',
          900: '#7a2b12',
        },
        success: {
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
        },
        warning: {
          400: '#fbbf24',
          500: '#f59e0b',
        },
        error: {
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
