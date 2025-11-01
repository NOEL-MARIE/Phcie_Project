/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
 
    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
       fontFamily: {
        Djingo: ["Djingo", "sans-serif"],
        Ultravision: ["Ultravision", "sans-serif"],
        Horix: ["Horix", "sans-serif"],
        Work: ["Work Sans", "sans-serif"],
      },
      colors: {
        greencp: "#28A745",
        bannercol: "#304D30",
        cdone: "#F1FAFE",
        cdsd: "#FDF7E8",
        cdtd: "#E8FFE7",
        

        // about us color blocs
        oneblock: "#BFE5C7",
        sdblock: "#FAEDC9",
        tdblock: "#C5EF99",
        frblock: "#F8ECFE",
      },
    },
  },
  plugins: [],
}

