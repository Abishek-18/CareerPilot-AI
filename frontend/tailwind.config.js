/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f6ff',
          100: '#e0edff',
          200: '#c7ddff',
          300: '#9ec3ff',
          400: '#6d9dff',
          500: '#3b70f6',
          600: '#2551eb',
          700: '#1d3ed8',
          800: '#1e34af',
          900: '#1e2f8a',
          950: '#121c54',
        },
        slate: {
          850: '#151e2e',
          950: '#0b0f19',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.36)',
        'glow': '0 0 20px -5px rgba(59, 112, 246, 0.5)',
      }
    },
  },
  plugins: [],
}
