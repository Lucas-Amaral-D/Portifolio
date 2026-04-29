import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Sora'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
        display: ["'Clash Display'", "sans-serif"],
      },
      colors: {
        cream: "#F8F9FB",
        "gray-soft": "#EAEAF0",
        "gray-mid": "#C8C8D8",
        "purple-soft": "#7C6FF7",
        "purple-light": "#EEF0FF",
        "purple-mid": "#9B92FF",
        "blue-elegant": "#3B82F6",
        "blue-soft": "#EFF6FF",
      },
      animation: {
        "float-slow": "floatSlow 20s ease-in-out infinite",
        "float-medium": "floatMedium 15s ease-in-out infinite",
        "pulse-slow": "pulseSlow 4s ease-in-out infinite",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "spin-slow": "spin 20s linear infinite",
        "marquee": "marquee 30s linear infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "25%": { transform: "translateY(-30px) translateX(15px)" },
          "50%": { transform: "translateY(-15px) translateX(-10px)" },
          "75%": { transform: "translateY(-25px) translateX(20px)" },
        },
        floatMedium: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "33%": { transform: "translateY(20px) translateX(-15px)" },
          "66%": { transform: "translateY(-20px) translateX(10px)" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.7" },
        },
        slideUp: {
          from: { transform: "translateY(40px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-soft": "linear-gradient(135deg, #F8F9FB 0%, #EEF0FF 50%, #F0F4FF 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
