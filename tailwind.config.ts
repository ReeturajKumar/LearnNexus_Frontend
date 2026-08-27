import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-SourceSans)", "Source Sans Pro", "sans-serif"],
        source: ["var(--font-SourceSans)", "Source Sans Pro", "sans-serif"],
        poppins: ["var(--font-SourceSans)", "Source Sans Pro", "sans-serif"],
        josefin: ["var(--font-SourceSans)", "Source Sans Pro", "sans-serif"],
      },
      colors: {
        sage: {
          DEFAULT: "#8f9785",
          hover: "#7a8271",
          light: "#a5ac9c",
          dark: "#636a5b",
          subtle: "rgba(143, 151, 133, 0.15)",
        },
        charcoal: {
          DEFAULT: "#1c1b1b",
          card: "#262525",
          dark: "#141313",
          light: "#313030",
        },
        slate: {
          DEFAULT: "#474545",
          light: "#5c5959",
          dark: "#333131",
        },
        offwhite: {
          DEFAULT: "#f3f3f3",
          dark: "#e2e2e2",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      screens: {
          sm: "400px",
          md: "800px",
          lg: "1000px",
          xl: "1200px",
          "2xl": "1500px",
          "1100px": "1100px", // Custom breakpoint (if needed)
          "1300px": "1300px", // Custom breakpoint (if needed)
          "1400px": "1400px", // Custom breakpoint (if needed)
        // "1000px": "1000px",
        // "1100px": "1100px",
        // "1200px": "1200px",
        // "1300px": "1300px",
        // "1400px": "1400px",
        // "1500px": "1500px",
        // "800px": "800px",
        // "400px": "400px",
      }
      
    },
  },
  plugins: [],
} satisfies Config;
