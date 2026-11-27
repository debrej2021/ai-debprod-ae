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
        obsidian: "#0B1120",
        sand: "#FAF8F5",
        uaeGold: "#C89B3C",
        uaeEmerald: "#059669",
      },
    },
  },
  plugins: [],
};

export default config;
