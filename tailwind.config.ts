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
        linkedin: {
          bg: "#F4F2EE",
          blue: "#0A66C2",
          blueHover: "#004182",
          blueSoft: "#EDF3F8",
          blueTint: "#DDE7F1",
          text: "rgba(0, 0, 0, 0.9)",
          secondary: "rgba(0, 0, 0, 0.6)",
          border: "rgba(0, 0, 0, 0.08)",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "system-ui",
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          '"Fira Sans"',
          "Ubuntu",
          "Oxygen",
          '"Oxygen Sans"',
          "Cantarell",
          '"Droid Sans"',
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Lucida Grande"',
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fadeIn 0.2s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
