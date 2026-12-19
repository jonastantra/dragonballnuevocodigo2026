/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          0: "#0B0D12",
          1: "#111520",
          2: "#181E2C",
        },
        db: {
          black: "#0B0D12",
          panel: "#131722",
          panel2: "#1A2030",
          orange: "#F97316",
          orangeHover: "#FB923C",
          gold: "#F5B700",
          blue: "#3B82F6",
          muted: "#A3ACBE",
        },
      },
      boxShadow: {
        glow: "0 12px 36px rgba(249, 115, 22, 0.16)",
        card: "0 14px 36px rgba(0, 0, 0, 0.32)",
      },
    },
  },
  plugins: [],
};
