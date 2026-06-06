/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aureusCream: '#FBF9F4',      // Luxury Soft background cream
        aureusCharcoal: '#1C1C1C',   // Deep rich dark luxury text
        aureusNavy: '#0B1B3D',       // Premium corporate navy
        aureusGold: '#C5A880',       // Accent luxury gold border/buttons
        aureusGoldHover: '#B3966E',  // Dark gold interaction
        luxuryNavy: '#071126'
      },
      scale: {
        '101': '1.01',
        '102': '1.02',
      }
    },
  },
  plugins: [],
}