/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#101B2D',
          blue: '#2563EB',
          'blue-dark': '#1D4ED8',
          'blue-light': '#3B82F6',
          ice: '#F8FAFC',
          charcoal: '#1E293B',
          grey: '#94A3B8',
          'grey-light': '#E2E8F0',
          gold: '#D6A85F',
          'gold-dark': '#B8863A',
          'gold-light': '#E5C07B',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(16, 27, 45, 0.06), 0 2px 6px -1px rgba(16, 27, 45, 0.04)',
        'card-hover': '0 12px 30px -4px rgba(16, 27, 45, 0.12), 0 4px 10px -2px rgba(16, 27, 45, 0.06)',
        'glow': '0 0 25px rgba(37, 99, 235, 0.25)',
      },
    },
  },
  plugins: [],
}
