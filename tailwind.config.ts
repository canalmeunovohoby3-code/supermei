import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#01091C",
          950: "#010714",
          900: "#01091C",
          800: "#041029",
          700: "#081838",
          600: "#0C2249",
          500: "#122D5C",
        },
        lime: {
          DEFAULT: "#BAFD02",
          300: "#DCFF7A",
          400: "#C9FE3A",
          500: "#BAFD02",
          600: "#9BD400",
          700: "#7AAB00",
        },
        mist: {
          DEFAULT: "#9DAFC3",
          200: "#D3DBE5",
          300: "#BAC6D4",
          400: "#9DAFC3",
          500: "#7E92A9",
          600: "#5F7288",
        },
        paper: {
          DEFAULT: "#F4F6F9",
          50: "#FAFBFD",
          100: "#F0F3F7",
          200: "#E4E9F0",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(1, 9, 28, 0.16)",
        card: "0 1px 2px rgba(1, 9, 28, 0.04), 0 12px 32px -12px rgba(1, 9, 28, 0.12)",
        glow: "0 0 0 1px rgba(186, 253, 2, 0.28), 0 18px 60px -18px rgba(186, 253, 2, 0.35)",
        device: "0 40px 100px -30px rgba(1, 9, 28, 0.55), 0 18px 40px -20px rgba(1, 9, 28, 0.4)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
        "dash-flow": {
          "0%": { strokeDashoffset: "120" },
          "100%": { strokeDashoffset: "0" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(16px, -18px, 0)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.08)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        "dash-flow": "dash-flow 3s linear infinite",
        "spin-slow": "spin-slow 70s linear infinite",
        drift: "drift 16s ease-in-out infinite",
        "glow-pulse": "glow-pulse 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
