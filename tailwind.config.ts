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
        "code-bg": "#1e1e1e",
        "window-dot-red": "#ff5f56",
        "window-dot-yellow": "#ffbd2e",
        "window-dot-green": "#27c93f",
        "gradient-start": "#e8e4f3",
        "gradient-end": "#d4cce8",
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
