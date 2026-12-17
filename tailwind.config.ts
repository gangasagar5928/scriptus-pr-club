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
        ink: {
          deep: "#12110f",
          bg: "#161513",
          card: "#1c1a18",
          raised: "#262421",
        },
        cream: {
          primary: "#efe9de",
          secondary: "#aaa398",
          muted: "#8a847a",
        },
        brass: {
          DEFAULT: "#c9a449",
          text: "#d8b96a",
          hover: "#d9b760",
        },
      },
      fontFamily: {
        serif: ["var(--font-newsreader)", "Georgia", "Cambria", "serif"],
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      transitionTimingFunction: {
        unslop: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
