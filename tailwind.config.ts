import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#F3F0FF",
          100: "#E8E9FF",
          200: "#C9C3F0",
          300: "#A89CF7",
          400: "#7060F5",
          500: "#533AFD",
          600: "#4329E8",
          700: "#3720D4",
          900: "#241576",
        },
        accent: {
          DEFAULT: "#FF6118",
          50: "#FFF1E8",
          100: "#FFE0CC",
          600: "#E2540F",
          700: "#C2410C",
        },
        ink: {
          DEFAULT: "#061B31",
          900: "#061B31",
          700: "#273951",
          600: "#50617A",
          400: "#64748D",
        },
        line: {
          DEFAULT: "#D4DEE9",
          light: "#E5EDF5",
          hover: "#B8CCDB",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          alt: "#F7F9FC",
          dark: "#0D1738",
          darkalt: "#1A2C44",
        },
        badge: {
          kuliner: "#4329E8",
          bisnis: "#1D4ED8",
          info: "#334155",
          event: "#C2410C",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Oxygen",
          "Ubuntu",
          "Cantarell",
          "sans-serif",
        ],
      },
      fontSize: {
        "display": ["48px", { lineHeight: "55.2px", fontWeight: "300" }],
        "h1-mobile": ["32px", { lineHeight: "38px", fontWeight: "600" }],
        "h2": ["32px", { lineHeight: "35.2px", fontWeight: "300" }],
        "h2-mobile": ["24px", { lineHeight: "30px", fontWeight: "600" }],
        "h3": ["26px", { lineHeight: "29.12px", fontWeight: "300" }],
        "h3-card": ["16px", { lineHeight: "22.4px", fontWeight: "600" }],
        "h4": ["16px", { lineHeight: "22.4px", fontWeight: "400" }],
        "body": ["17px", { lineHeight: "1.75", fontWeight: "400" }],
        "ui": ["14px", { lineHeight: "21px", fontWeight: "400" }],
        "caption": ["12px", { lineHeight: "16.8px", fontWeight: "400" }],
      },
      spacing: {
        "13": "52px",
        "15": "60px",
      },
      borderRadius: {
        DEFAULT: "4px",
        card: "5px",
        nav: "6px",
      },
      boxShadow: {
        z1: "0px 1px 2px rgba(0, 0, 0, 0.04)",
        z2: "0px 4px 12px rgba(0, 0, 0, 0.08)",
        z3: "0px 10px 40px rgba(0, 0, 0, 0.1)",
        z4: "0px 20px 60px rgba(0, 0, 0, 0.15)",
      },
      backgroundImage: {
        "gradient-stripe": "linear-gradient(135deg, #533AFD 0%, #FF6118 100%)",
        "gradient-stripe-soft":
          "linear-gradient(180deg, rgba(83,58,253,0.08) 0%, rgba(255,97,24,0.04) 100%)",
      },
      maxWidth: {
        prose: "68ch",
        container: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
