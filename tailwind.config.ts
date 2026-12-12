import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#070709",
        carbon: "#111116",
        carbonSoft: "#17171D",
        gold: "#F59E0B",
        goldSoft: "#FBBF24",
        goldDeep: "#B45309",
        smoke: "#9A9AA5",
        line: "rgba(255,255,255,0.08)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      letterSpacing: {
        ultra: "0.42em",
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(245,158,11,0.35), 0 18px 60px -18px rgba(245,158,11,0.45)",
        card: "0 30px 80px -40px rgba(0,0,0,0.9)",
        inset: "inset 0 1px 0 0 rgba(255,255,255,0.06)",
      },
      backgroundImage: {
        "gold-sheen":
          "linear-gradient(110deg, #F59E0B 0%, #FDE68A 35%, #F59E0B 60%, #B45309 100%)",
        "radial-fade":
          "radial-gradient(ellipse at center, rgba(245,158,11,0.16) 0%, rgba(7,7,9,0) 65%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-50%,0,0)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translate3d(-50%,0,0)" },
          "100%": { transform: "translate3d(0,0,0)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.7)", opacity: "0" },
          "100%": { transform: "scale(1.7)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "scroll-dot": {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "35%": { opacity: "1" },
          "100%": { transform: "translateY(26px)", opacity: "0" },
        },
        "card-entrance": {
          "0%": { opacity: "0", transform: "scale(0.92) translateY(14px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        sheen: {
          "0%": { transform: "translateX(-150%) skewX(-18deg)" },
          "100%": { transform: "translateX(450%) skewX(-18deg)" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
        "marquee-slow": "marquee 55s linear infinite",
        "marquee-reverse": "marquee-reverse 46s linear infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.16,1,0.3,1) infinite",
        shimmer: "shimmer 6s linear infinite",
        floaty: "floaty 6s ease-in-out infinite",
        "scroll-dot": "scroll-dot 2.2s ease-in-out infinite",
        "card-entrance": "card-entrance 0.7s cubic-bezier(0.22,1,0.36,1) both",
        "float-slow": "float-slow 7s ease-in-out infinite",
        sheen: "sheen 1.2s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
