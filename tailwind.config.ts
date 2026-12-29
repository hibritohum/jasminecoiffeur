import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#171615", soft: "#2B2926" },          // Charcoal Black
        cream: { DEFAULT: "#F5F0E8", deep: "#ECE4D8" },        // Warm Ivory
        beige: "#E4DACB",
        champagne: { DEFAULT: "#E3D3B5", light: "#EFE6D6" },
        mink: { DEFAULT: "#8A8176", dark: "#645C52" },          // Warm Taupe (koyu ton: metin)
        gold: { DEFAULT: "#C5A46A", light: "#D9C192", dark: "#7D6130" },  // Champagne Gold (koyu ton: açık zeminde metin)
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
