/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        pine: {
          950: "#0B1712",
          900: "#10231C",
          800: "#17332A",
          700: "#1F4136",
          600: "#2B5847",
        },
        brass: {
          400: "#E3BD78",
          500: "#D4A24C",
          600: "#B4822F",
        },
        sage: {
          400: "#9CC28C",
          500: "#7FB069",
        },
        paper: "#EDE6D6",
        rust: "#C1613F",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 1px 1px, rgba(237,230,214,0.04) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
}

