import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#121814",
        surface: "#1B231D",
        surface2: "#212B23",
        edge: "#2C372E",
        ink: "#EDEAE2",
        inkDim: "#A9B3A6",
        inkFaint: "#6C776A",
        gold: "#E8A33D",
        goldDim: "#8C6A2E",
        sage: "#6FA98C",
        rust: "#C4593B",
        sky: "#5B8AA6",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        panel: "10px",
      },
      keyframes: {
        pulseBar: {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" },
        },
      },
      animation: {
        pulseBar: "pulseBar 1.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
