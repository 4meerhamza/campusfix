import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { 950: "#0a0e27", 900: "#111836", 800: "#1a2247" },
        brand: { DEFAULT: "#7c3aed", light: "#a78bfa" },
      },
    },
  },
  plugins: [],
};
export default config;
