/** @type {import('tailwindcss').Config} */
/* ============================================================
   FILE: tailwind.config.js
   PURPOSE: Tailwind CSS configuration for BTBMS frontend
   ============================================================ */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",  // Scan all JS/JSX files for class names
  ],
  theme: {
    extend: {
      // Custom color palette for Kigali Express Bus brand
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        }
      }
    },
  },
  plugins: [],
}
