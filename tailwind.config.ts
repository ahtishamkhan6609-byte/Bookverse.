import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#12201C",
          light: "#1B2E27",
          soft: "#233A32",
        },
        paper: {
          DEFAULT: "#EFE6D4",
          dim: "#E4D8C0",
          deep: "#D8C9A8",
        },
        brass: {
          DEFAULT: "#B08D57",
          light: "#C9A876",
          deep: "#8C6D3E",
        },
        wine: {
          DEFAULT: "#7A2E2E",
          light: "#9A4444",
        },
        ash: "#6B7570",
        sepia: {
          bg: "#F1E7D0",
          text: "#3B2F1E",
        },
      },
      fontFamily: {
        display: ["Fraunces", "ui-serif", "Georgia", "serif"],
        reading: ["\"Source Serif 4\"", "ui-serif", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "paper-grain":
          "radial-gradient(circle at 20% 20%, rgba(176,141,87,0.06) 0%, transparent 45%), radial-gradient(circle at 80% 60%, rgba(122,46,46,0.05) 0%, transparent 40%)",
      },
      boxShadow: {
        spine: "inset -3px 0 6px rgba(0,0,0,0.35), 2px 2px 8px rgba(0,0,0,0.35)",
        card: "0 8px 30px rgba(18,32,28,0.25)",
      },
      keyframes: {
        pageturn: {
          "0%": { transform: "rotateY(0deg)" },
          "100%": { transform: "rotateY(-8deg)" },
        },
        riseFade: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        riseFade: "riseFade 0.5s ease-out both",
      },
    },
  },
  plugins: [],
} satisfies Config;
