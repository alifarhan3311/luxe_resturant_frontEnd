/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8C766",
          dark: "#A8862A",
        },
        charcoal: {
          DEFAULT: "#0B0B0C",
          light: "#161618",
          lighter: "#1F1F22",
        },
        ivory: "#F5F3EE",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        body: ["'Manrope'", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #D4AF37 0%, #F4E5A1 50%, #A8862A 100%)",
      },
      boxShadow: {
        gold: "0 0 30px rgba(212,175,55,0.25)",
        glass: "0 8px 32px rgba(0,0,0,0.4)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-500px 0" },
          "100%": { backgroundPosition: "500px 0" },
        },
        fadeInUp: {
          from: { opacity: 0, transform: "translateY(24px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        shimmer: "shimmer 1.6s linear infinite",
        fadeInUp: "fadeInUp 0.7s ease forwards",
      },
    },
  },
  plugins: [],
};
