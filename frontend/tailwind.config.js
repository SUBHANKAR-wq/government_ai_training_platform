/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'gov-navy': '#1e3a5f',
        'gov-navy-dark': '#152d4a',
        'gov-navy-light': '#2a4f80',
        'gov-charcoal': '#2d3748',
        'gov-saffron': '#d4a017',
        'gov-saffron-light': '#e8b830',
        'gov-green': '#2e7d32',
        'gov-green-light': '#43a047',
        'gov-bg': '#f8f9fa',
        'gov-card': '#ffffff',
        'gov-border': '#e2e8f0',
        'gov-muted': '#718096',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gov': '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)',
        'gov-md': '0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.04)',
      },
    },
  },
  plugins: [],
};
