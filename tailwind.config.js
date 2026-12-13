/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', "serif"],
        sans: ["Inter", "sans-serif"],
        script: ['"Great Vibes"', "cursive"], // Added for the cursive headings
      },
      colors: {
        paper: "#FDFBF7",
        ink: "#2C2C2C",
        gold: "#8B7355",
        // Colors mapped from your new screenshots
        accent: "#C49B75",
        darkAccent: "#5C4033",
      },
    },
  },
  plugins: [],
};
