import type { Config } from "tailwindcss";

const status = (name: string) => ({
  DEFAULT: `var(--status-${name}-bg)`,
  foreground: `var(--status-${name}-fg)`,
});

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--bg-rgb) / <alpha-value>)",
        foreground: "rgb(var(--text-rgb) / <alpha-value>)",
        card: {
          DEFAULT: "rgb(var(--surface-rgb) / <alpha-value>)",
          raised: "rgb(var(--surface-raised-rgb) / <alpha-value>)",
        },
        border: "rgb(var(--border-rgb) / <alpha-value>)",
        "muted-foreground": "rgb(var(--muted-rgb) / <alpha-value>)",
        brand: {
          DEFAULT: "rgb(var(--brand-rgb) / <alpha-value>)",
          foreground: "var(--brand-fg)",
          text: "var(--brand-text)",
        },
        overlay: "var(--overlay)",
        status: {
          free: status("free"),
          occupied: status("occupied"),
          "needs-order": status("needs-order"),
          ordered: status("ordered"),
          "food-ready": status("food-ready"),
          dining: status("dining"),
          "bill-requested": status("bill-requested"),
          "needs-cleaning": status("needs-cleaning"),
        },
        canvas: "rgb(var(--bg-rgb) / <alpha-value>)",
        surface: "rgb(var(--surface-rgb) / <alpha-value>)",
        raised: "rgb(var(--surface-raised-rgb) / <alpha-value>)",
        line: "rgb(var(--border-rgb) / <alpha-value>)",
        ink: "rgb(var(--text-rgb) / <alpha-value>)",
        muted: "rgb(var(--muted-rgb) / <alpha-value>)",
        faint: "rgb(var(--muted-rgb) / <alpha-value>)",
        accent: "rgb(var(--brand-rgb) / <alpha-value>)",
        accentSoft: "rgb(var(--brand-soft-rgb) / <alpha-value>)",
        jade: "rgb(var(--jade-rgb) / <alpha-value>)",
        coral: "rgb(var(--coral-rgb) / <alpha-value>)",
        iris: "rgb(var(--iris-rgb) / <alpha-value>)",
        clay: "rgb(var(--clay-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "ui-serif", "Georgia", "serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      borderRadius: {
        control: "0.75rem",
        card: "1rem",
        sheet: "1.5rem",
      },
      boxShadow: {
        card: "0 1px 2px rgb(28 25 21 / 0.04)",
        float: "0 8px 24px rgb(28 25 21 / 0.12)",
        sheet: "0 40px 120px -30px rgba(0,0,0,0.85)",
        paper: "0 30px 80px -30px rgba(0,0,0,0.7)",
      },
    },
  },
  plugins: [],
};

export default config;
