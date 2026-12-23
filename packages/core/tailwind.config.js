/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "../vanilla/**/*.{html,js}",
    "../react/src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        yui: {
          primary: '#3b82f6',
          secondary: '#10b981',
          accent: '#f59e0b',
          dark: '#1f2937',
          light: '#f3f4f6',
        }
      }
    },
  },
  plugins: [],
}
