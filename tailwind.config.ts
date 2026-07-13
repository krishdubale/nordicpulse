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
        'np-bg': '#f8f8f8',
        'np-card': '#ffffff',
        'np-primary': '#1a1a2e',
        'np-secondary': '#c0392b',
        'np-accent': '#2c3e50',
        'np-text': '#1a1a1a',
        'np-muted': '#6b7280',
      },
      fontFamily: {
        headline: ['var(--font-merriweather)'],
        body: ['var(--font-inter)'],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
