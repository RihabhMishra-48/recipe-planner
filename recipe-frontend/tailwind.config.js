
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef8ff",
          100: "#d9edff",
          200: "#b8dcff",
          300: "#8ac5ff",
          400: "#5aa8ff",
          500: "#3a8fff",
          600: "#1f6ef0",
          700: "#1657c2",
          800: "#14479a",
          900: "#133e7d"
        }
      }
    },
  },
  plugins: [],
}
