import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#f9f9f9",
        surface: "#f9f9f9",
        "surface-dim": "#dadada",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f3f3f3",
        "surface-container": "#eeeeee",
        "surface-container-high": "#e8e8e8",
        "surface-container-highest": "#e2e2e2",
        "on-surface": "#1a1c1c",
        "on-surface-variant": "#4e4639",
        primary: "#775a19",
        "primary-container": "#c5a059",
        "on-primary-container": "#4e3700",
        secondary: "#2c3e50",
        "secondary-container": "#cfe2f9",
        tertiary: "#75584d",
        outline: "#7f7667",
        "outline-variant": "#d1c5b4"
      },
      fontFamily: {
        manrope: ["Manrope", "Inter", "Segoe UI", "sans-serif"],
        inter: ["Inter", "Segoe UI", "sans-serif"]
      },
      maxWidth: {
        container: "1200px"
      },
      spacing: {
        gutter: "24px",
        xl: "80px",
        lg: "48px",
        md: "24px",
        sm: "12px",
        xs: "4px"
      },
      boxShadow: {
        ambient: "0 10px 30px rgba(0, 0, 0, 0.04)",
        lift: "0 18px 45px rgba(26, 28, 28, 0.08)"
      }
    }
  },
  plugins: [forms]
};

export default config;
