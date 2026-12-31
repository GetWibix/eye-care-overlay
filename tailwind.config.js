/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        obsidian: "#09090b",
        surface: "#111114",
        accent: "#38bdf8",
      },
      fontFamily: {
        sans: ['"Segoe UI"', '"Noto Sans Arabic"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
