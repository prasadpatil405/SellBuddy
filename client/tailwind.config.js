/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        srm: {
          blue: "#004b91",
          gold: "#f1b31c",
          white: "#ffffff"
        }
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}
