/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          50: '#f0fdf4',
          100: '#dcfce7',
          600: '#16a34a',
        },
        blue: {
          50: '#eff6ff',
          600: '#2563eb',
        },
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          400: '#94a3b8',
          500: '#64748b',
          800: '#1e293b',
        }
      }
    },
  },
  plugins: [],
}
