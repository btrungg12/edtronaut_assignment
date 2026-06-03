/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          indigo: "#2618D9",
          deep: "#1F18C0",
          mint: "#21D99B",
          mintBright: "#00E59B",
          purple: "#F3F0FF",
          border: "#E6E8F0",
        },
      },
      boxShadow: {
        soft: "0 18px 60px rgba(31, 24, 192, 0.08)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
