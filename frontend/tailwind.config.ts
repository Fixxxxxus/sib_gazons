import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0f3d2a",
          light: "#1a5c3d",
          dark: "#082318",
          muted: "rgba(15, 61, 42, 0.08)",
        },
        accent: {
          DEFAULT: "#c9a227",
          light: "#e4bc3d",
          dark: "#8b7319",
          muted: "rgba(201, 162, 39, 0.12)",
        },
        cream: {
          DEFAULT: "#f7f5f0",
          dark: "#ebe8e0",
        },
        ink: {
          DEFAULT: "#1a1a1a",
          soft: "#4a4a4a",
          muted: "#6b6b6b",
        },
      },
      fontFamily: {
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(2.5rem, 5vw + 1rem, 4.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-xl": ["clamp(2rem, 4vw + 0.5rem, 3.5rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(1.75rem, 3vw + 0.5rem, 2.5rem)", { lineHeight: "1.2" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
        "section": "clamp(5rem, 12vw, 8rem)",
        "section-sm": "clamp(3rem, 6vw, 4.5rem)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
        "full-xl": "9999px",
      },
      boxShadow: {
        "soft": "0 4px 24px -4px rgba(15, 61, 42, 0.08), 0 2px 8px -2px rgba(15, 61, 42, 0.04)",
        "soft-lg": "0 24px 48px -12px rgba(15, 61, 42, 0.12), 0 8px 24px -8px rgba(15, 61, 42, 0.06)",
        "glow": "0 0 0 1px rgba(201, 162, 39, 0.2), 0 8px 32px -8px rgba(201, 162, 39, 0.25)",
        "card-hover": "0 32px 64px -12px rgba(15, 61, 42, 0.18), 0 12px 32px -8px rgba(15, 61, 42, 0.08)",
      },
      backgroundImage: {
        "gradient-hero": "linear-gradient(135deg, #0f3d2a 0%, #0a281c 50%, #082318 100%)",
        "gradient-mesh": "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(201, 162, 39, 0.15), transparent), radial-gradient(ellipse 60% 40% at 100% 50%, rgba(15, 61, 42, 0.06), transparent), radial-gradient(ellipse 50% 30% at 0% 80%, rgba(15, 61, 42, 0.06), transparent)",
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
