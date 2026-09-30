/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FAFAFA",
        surface: "#111111",
        "surface-hover": "#1C1C1E",
        accent: "#FF5500",
        "accent-muted": "#EA580C",
        "text-primary": "#09090B",
        "text-muted": "#52525B",
        rust: "#C2410C",
      },
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "'Inter'", "system-ui", "sans-serif"],
        heading: ["'Plus Jakarta Sans'", "'Inter'", "system-ui", "sans-serif"],
        body: ["'Inter'", "'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        handwriting: ["'Caveat'", "'Covered By Your Grace'", "cursive"],
      },
    },
  },
  plugins: [],
}
