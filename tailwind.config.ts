import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0f",
        surface: "#13131a",
        "surface-2": "#1a1a24",
        border: "#1e1e2e",
        "text-primary": "#e4e4e7",
        "text-secondary": "#71717a",
        accent: "#6366f1",
        bullish: "#22c55e",
        neutral: "#eab308",
        bearish: "#ef4444",
        "bullish-muted": "#166534",
        "neutral-muted": "#854d0e",
        "bearish-muted": "#991b1b",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
