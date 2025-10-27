/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
     colors: {
      background:"var(--color-background)",
      inputBg:"var(--color-input-background)",
      mainBackground:"var(--color-main-background)",
      activeBackground:"var(--color-active-background)",
      hoverBackground:"var(--color-hover-background)",
      textColor : "var(--text-color)",
      textColor2 : "var(--text-color-2)",
      textColor3 : "var(--text-color-3)",
      textColor4 : "var(--text-color-4)",
      borderColor : "var(--border-color)",
      borderTablecolor : "var( --border-table-color)",
      bgBoardcolor : "var(--bg-board-color)",
      bgBoardcolor2 : "var(--bg-board-color-2)",
    
  },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
}
