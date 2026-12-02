import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Persian Indigo: the dark-mode identity color, from the
        // approved palette.
        midnight: "#360568",
        slate: "#26043F",
        // Tekhelet accent (token name kept as "lavender" so existing
        // component classes, text-lavender, bg-lavender-light, etc,
        // don't need rewriting, only the hex values change).
        lavender: {
          DEFAULT: "#5B2A86",
          light: "#7785AC",
          dim: "#360568",
        },
        // Light neutral derived from Celadon: the light-mode page color
        ivory: "#F6FBF8",
        softwhite: "#FFFFFF",
        // Light Teal: the secondary highlight
        sakura: "#9AC6C5",
        // Glaucous: contour lines, hairline accents, muted text
        contour: "#7785AC",
        // Celadon: a soft tertiary accent used sparingly
        blush: "#A5E6BA",
      },
      fontFamily: {
        display: ['"Times New Roman"', "Times", "serif"],
        body: ['"Times New Roman"', "Times", "serif"],
        mono: ['"Times New Roman"', "Times", "serif"],
        script: ['"Times New Roman"', "Times", "serif"],
      },
      maxWidth: {
        content: "1240px",
      },
      backgroundImage: {
        "grain": "url('/images/noise.png')",
      },
    },
  },
  plugins: [],
};
export default config;
