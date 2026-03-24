import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "#d9dddf",
        input: "#d9dddf",
        ring: "#0f766e",
        background: "#f4f7f6",
        foreground: "#10201c",
        primary: {
          DEFAULT: "#0f766e",
          foreground: "#f5fffc",
        },
        secondary: {
          DEFAULT: "#dff1eb",
          foreground: "#12312a",
        },
        muted: {
          DEFAULT: "#e9eeec",
          foreground: "#61706b",
        },
        accent: {
          DEFAULT: "#f0f8f5",
          foreground: "#15453a",
        },
        card: {
          DEFAULT: "#ffffff",
          foreground: "#10201c",
        },
      },
      borderRadius: {
        xl: "1rem",
      },
      boxShadow: {
        soft: "0 18px 60px rgba(16, 32, 28, 0.08)",
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(15, 118, 110, 0.08) 1px, transparent 0)",
      },
      backgroundSize: {
        grid: "24px 24px",
      },
    },
  },
  plugins: [],
};

export default config;
