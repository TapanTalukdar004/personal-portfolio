import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void:  "#050505",
        gold:  "#D4AF37",
        ember: "#8B0000",
      },
      fontFamily: {
        serif: ["Cinzel", "serif"],
        sans:  ["Inter", "sans-serif"],
      },
      animation: {
        "bounce-slow": "bounce 2s infinite",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
        "ember-rise": "emberRise 3s ease-in infinite",
      },
      keyframes: {
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 20px #D4AF3740" },
          "50%":      { boxShadow: "0 0 60px #D4AF3780, 0 0 100px #8B000040" },
        },
        emberRise: {
          "0%":   { transform: "translateY(0) translateX(0)", opacity: "1" },
          "100%": { transform: "translateY(-100vh) translateX(20px)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
