/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0C0E",
        panel: "#131417",
        line: "#22252A",
        ivory: "#F3F1EC",
        mute: "#8B8F98",
        brass: "#C9A24A",
        brassDim: "#8C7433",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
