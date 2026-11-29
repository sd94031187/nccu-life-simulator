import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        nccu: {
          navy: "#162B49",
          "navy-deep": "#0E1D33",
          "navy-soft": "#24416B",
          burgundy: "#7C1D2E",
          "burgundy-deep": "#5B1320",
          "burgundy-soft": "#A33146",
          paper: "#F7F3EB",
          "paper-warm": "#EFE7D8",
          "paper-card": "#FCF9F2",
          gold: "#C6A15B",
          "gold-light": "#E5CFA0",
          ink: "#23252C",
          "ink-muted": "#5A6070",
        },
      },
      fontFamily: {
        serif: [
          '"Noto Serif TC"',
          '"Songti TC"',
          '"Hiragino Mincho ProN"',
          "Georgia",
          "serif",
        ],
        sans: [
          '"Noto Sans TC"',
          '"PingFang TC"',
          '"Hiragino Sans"',
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 8px 24px -6px rgba(22, 43, 73, 0.12), 0 2px 6px -1px rgba(22, 43, 73, 0.06)",
        "card-hover": "0 14px 32px -6px rgba(22, 43, 73, 0.18), 0 4px 10px -2px rgba(124, 29, 46, 0.10)",
        "board-inset": "inset 0 1px 0 rgba(255,255,255,0.85), inset 0 -1px 0 rgba(22,43,73,0.08)",
      },
      backgroundImage: {
        "paper-grain":
          "radial-gradient(rgba(22, 43, 73, 0.035) 1px, transparent 0), radial-gradient(rgba(124, 29, 46, 0.025) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};

export default config;
