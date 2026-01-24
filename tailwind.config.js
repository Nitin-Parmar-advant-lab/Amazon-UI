/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./script.js",
    "./paging/**/*.{html,js}",
    "./assets/**/*.{js,html}",
    "./src/**/*.{css,js}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "360px",
        "3xl": "1152px",
        "4xl": "1280px",
        "5xl": "1440px",
        "6xl": "1536px",
        "7xl": "1680px",
      },
    },
  },
  plugins: [],
};
