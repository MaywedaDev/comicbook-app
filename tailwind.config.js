/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bgPrimary: "var(--bg-primary)",
        bgSurface: "var(--bg-surface)",
        bgSurfaceRaised: "var(--bg-surface-raised)",
        textPrimary: "var(--text-primary)",
        textSecondary: "var(--text-secondary)",
        accentPrimary: "var(--accent-primary)",
        accentOnAccent: "var(--accent-on-accent)",
        borderDefault: "var(--border-default)",
        ratingStar: "var(--rating-star)",
        statusSuccess: "var(--status-success)",
        statusDanger: "var(--status-danger)",
      },
      fontFamily: {
        regular: ["Inter_400Regular"],
        semibold: ["Inter_600SemiBold"],
        bold: ["Inter_700Bold"],
        extrabold: ["Inter_800ExtraBold"],
      },
      spacing: {
        xxs: "2px",
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        xxl: "24px",
        xxxl: "32px",
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "20px",
        full: "9999px",
      }
    },
  },
  plugins: [],
}
