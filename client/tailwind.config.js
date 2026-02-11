/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Colors extracted from the reference images/site
        rednexDark: '#042c26',   // Deep green for buttons/text
        rednexLight: '#e7f3e6',  // Light green background
        rednexAccent: '#d1e7d0', // Slightly darker light green for accents
        rednexGray: '#3a6351',   // Secondary text color
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // A clean standard font
      }
    },
  },
  plugins: [],
}