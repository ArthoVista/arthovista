/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#060b18",
          mid: "#0d172e",
          light: "#172545",
          dark: "#030712",
          card: "#0f1c3a",
        },
        primary: {
          DEFAULT: "#0d9488",
          light: "#14b8a6",
          dark: "#0f766e",
          glow: "rgba(13, 148, 136, 0.35)",
          50: '#f5f7ff',
          100: '#ebf0ff',
          200: '#d6e0ff',
          300: '#b3c7ff',
          400: '#85a3ff',
          500: '#4f73ff',
          600: '#2b4cff',
          700: '#1430eb',
          800: '#0f24c2',
          900: '#132199',
          950: '#0b105c',
        },
        slate: {
          850: '#1e293b',
          950: '#0f172a',
        },
        gold: {
          DEFAULT: "#d4af37",
          light: "#f5cf40",
          dark: "#b89025",
        },
        accent: {
          DEFAULT: "#f97316",
          light: "#fdba74",
          dark: "#ea580c",
        },
        cream: "#fffdfa",
      },
      fontFamily: {
        display: ["Poppins", "system-ui", "sans-serif"],
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        inter: ["Inter", "system-ui", "sans-serif"],
        poppins: ["Poppins", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "orange-glow": "0 8px 30px rgba(234, 88, 12, 0.25)",
        "card-3d": "0 20px 40px -15px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(13, 148, 136, 0.08)",
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.6s ease forwards",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        slideUp: {
          from: { opacity: 0, transform: "translateY(20px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
