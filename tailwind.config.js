/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: "#FFFEF9",
          100: "#FDFAF2",
          200: "#FAF5E8",
          300: "#F5EDDA",
          400: "#EDE3CB",
        },
        forest: {
          50: "#EDF5F0",
          100: "#D4E7DC",
          200: "#A8D1B6",
          300: "#6FB88C",
          400: "#40916C",
          500: "#2D6A4F",
          600: "#1B4332",
          700: "#14332A",
          800: "#0F2920",
          900: "#091A12",
        },
        gold: {
          50: "#FDF9EE",
          100: "#F8EFCF",
          200: "#F0DC9E",
          300: "#E5C56C",
          400: "#D4AF37",
          500: "#C9A96E",
          600: "#B8944F",
          700: "#9A7B3F",
        },
        coral: {
          50: "#FEF2EF",
          100: "#FCDDD5",
          200: "#F9B8A8",
          300: "#F28E74",
          400: "#E8735A",
          500: "#D95F46",
        },
        sage: {
          50: "#F2F7F0",
          100: "#E1EDDC",
          200: "#C7DEC0",
          300: "#A8CEA0",
          400: "#8BBE80",
          500: "#6FAD63",
        },
      },
      fontFamily: {
        display: [
          "Outfit",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Roboto",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        luxury: "0 4px 24px -2px rgba(27, 67, 50, 0.08)",
        "luxury-lg": "0 12px 48px -8px rgba(27, 67, 50, 0.12)",
        gold: "0 4px 20px -4px rgba(201, 169, 110, 0.25)",
        glow: "0 0 20px rgba(45, 106, 79, 0.15)",
        card: "0 1px 3px rgba(27, 67, 50, 0.06), 0 6px 16px -4px rgba(27, 67, 50, 0.08)",
        "card-hover":
          "0 4px 12px rgba(27, 67, 50, 0.1), 0 16px 32px -8px rgba(27, 67, 50, 0.14)",
        panel: "0 24px 70px rgba(27, 67, 50, 0.1)",
        "inner-gold": "inset 0 0 0 1px rgba(201, 169, 110, 0.2)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "slide-up": "slideUp 0.4s ease-out forwards",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
