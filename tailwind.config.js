/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./public/**/*.html",
    "./src/**/*.{js,mjs}"
  ],
  theme: {
    extend: {
      colors: {
        offwhite: "#F8F6F4",
        areia: "#EAE7E3",
        prata: "#C8C5C1",
        cinza: "#77736F",
        preto: "#11100F",
        branco: "#FFFFFF"
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "Cambria", "serif"],
        sans: ["'Inter'", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "sans-serif"]
      },
      letterSpacing: {
        editorial: "0.14em",
        brand: "0.2em"
      },
      borderRadius: {
        subtle: "2px"
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    }
  },
  plugins: []
};
