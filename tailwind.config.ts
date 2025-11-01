import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        hush: {
          black: '#0a0a0a',
          gray: '#1a1a1a',
          accent: '#ff6b35',
          light: '#f5f5f5',
        },
      },
    },
  },
  plugins: [],
};
export default config;
