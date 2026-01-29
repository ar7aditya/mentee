/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FACC15',
        secondary: '#000000',
        'dark-bg': '#0a0a0a',
        'dark-gray': '#1a1a1a',
        'dark-border': '#2a2a2a',
      },
      spacing: {
        'sidebar': '280px',
      }
    },
  },
  plugins: [],
}
