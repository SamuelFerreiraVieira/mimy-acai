/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mimy-purple': '#310061',
        'mimy-gold': '#DAA520',
      },
    },
  },
  plugins: [],
}