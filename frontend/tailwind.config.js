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
          50: '#effaf7',
          100: '#d8f3ec',
          200: '#b4e7da',
          300: '#83d5c3',
          400: '#51bda8',
          500: '#2fa391',
          600: '#0f8f7f',
          700: '#0b7469',
          800: '#0d5c54',
          900: '#13413d',
        }
      }
    },
  },
  plugins: [],
}
