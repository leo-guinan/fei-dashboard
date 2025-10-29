/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'ink': '#0f172a',
        'ink-2': '#1e293b',
        'accent': '#22d3ee',
        'accent-2': '#06b6d4',
        'good': '#10b981',
        'warn': '#f59e0b',
        'bad': '#ef4444',
      },
      backdropBlur: {
        'xs': '2px',
      }
    },
  },
  plugins: [],
}
