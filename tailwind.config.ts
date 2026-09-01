import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#0B0B0C",
                surface: "#111113",
                "surface-2": "#18181B",
                primary: "#FF6A00",
                secondary: "#FFB800",
                text: {
                    DEFAULT: "#F5F5F7",
                    muted: "#9CA3AF",
                    dim: "#6B7280",
                },
                border: "#1F1F22",
                "border-light": "#2A2A2E",
            },
            fontFamily: {
                sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
                display: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
            },
            fontSize: {
                "display-2xl": ["clamp(3.5rem, 9vw, 7.5rem)", { lineHeight: "0.92", letterSpacing: "-0.04em" }],
                "display-xl": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "0.96", letterSpacing: "-0.035em" }],
                "display-lg": ["clamp(2rem, 4.5vw, 3.75rem)", { lineHeight: "1.02", letterSpacing: "-0.025em" }],
                "heading-1": ["clamp(1.75rem, 3.5vw, 2.75rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
                "heading-2": ["clamp(1.25rem, 2.5vw, 2rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
                "heading-3": ["clamp(1.125rem, 2vw, 1.5rem)", { lineHeight: "1.25", letterSpacing: "-0.015em" }],
                "body-lg": ["clamp(1rem, 1.2vw, 1.125rem)", { lineHeight: "1.6", letterSpacing: "-0.01em" }],
                "body-base": ["0.9375rem", { lineHeight: "1.55", letterSpacing: "-0.005em" }],
                "label-sm": ["0.6875rem", { lineHeight: "1.2", letterSpacing: "0.28em" }],
                "label-xs": ["0.625rem", { lineHeight: "1.2", letterSpacing: "0.3em" }],
            },
            letterSpacing: {
                tightest: "-0.05em",
                tighter: "-0.03em",
                apple: "-0.025em",
                normal: "0em",
                wide: "0.15em",
                wider: "0.25em",
                widest: "0.35em",
            },
            borderRadius: {
                "4xl": "2rem",
                "5xl": "2.5rem",
            },
            backdropBlur: {
                xs: "2px",
                apple: "20px",
            },
            keyframes: {
                "fade-up": {
                    "0%": { opacity: "0", transform: "translateY(20px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                "fade-in": {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-12px)" },
                },
                "scroll-bounce": {
                    "0%, 100%": { transform: "translateY(0)", opacity: "1" },
                    "50%": { transform: "translateY(6px)", opacity: "0.5" },
                },
                "aurora-pulse": {
                    "0%, 100%": { opacity: "0.6", transform: "scale(1) translateY(0)" },
                    "50%": { opacity: "0.8", transform: "scale(1.1) translateY(-20px)" },
                },
                "aurora-drift": {
                    "0%, 100%": { transform: "translate(0,0) scale(1)", opacity: "0.4" },
                    "33%": { transform: "translate(30px,-20px) scale(1.05)", opacity: "0.6" },
                    "66%": { transform: "translate(-20px,10px) scale(0.95)", opacity: "0.5" },
                },
                "gradient-shift": {
                    "0%": { backgroundPosition: "0% 50%" },
                    "50%": { backgroundPosition: "100% 50%" },
                    "100%": { backgroundPosition: "0% 50%" },
                },
                "spin-slow": {
                    "0%": { transform: "rotate(0deg)" },
                    "100%": { transform: "rotate(360deg)" },
                },
            },
            animation: {
                "fade-up": "fade-up 0.8s cubic-bezier(0.22,1,0.36,1) both",
                "fade-in": "fade-in 0.6s ease both",
                float: "float 6s ease-in-out infinite",
                "scroll-bounce": "scroll-bounce 1.5s ease-in-out infinite",
                "aurora-pulse": "aurora-pulse 8s ease-in-out infinite",
                "aurora-drift": "aurora-drift 12s ease-in-out infinite",
                "gradient-shift": "gradient-shift 4s ease-in-out infinite",
                "spin-slow": "spin-slow 20s linear infinite",
            },
        },
    },
    plugins: [],
};
export default config;
