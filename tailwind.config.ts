import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#15120F", soft: "#2A2520" },
        cream: { DEFAULT: "#FAF6EF", deep: "#F3EBDF" },
        beige: "#E9DDCB",
        champagne: { DEFAULT: "#E6D3B3", light: "#F1E6D2" },
        mink: { DEFAULT: "#8B7766", dark: "#6B5A4C" },
        gold: { DEFAULT: "#B8924A", light: "#D8B977", dark: "#8C6B2F" },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Cormorant Fallback"', "Georgia", "serif"],
        sans: ["Montserrat", '"Montserrat Fallback"', "system-ui", "sans-serif"],
      },
      letterSpacing: { luxe: "0.32em" },
      maxWidth: { site: "1240px" },
      keyframes: {
        fadeUp: { "0%": { opacity: "0", transform: "translateY(18px)" }, "100%": { opacity: "1", transform: "none" } },
        slowZoom: { "0%": { transform: "scale(1.06)" }, "100%": { transform: "scale(1)" } },
      },
      animation: {
        fadeUp: "fadeUp .9s cubic-bezier(.2,.7,.2,1) both",
        slowZoom: "slowZoom 9s ease-out both",
      },
    },
  },
  plugins: [],
} satisfies Config;
