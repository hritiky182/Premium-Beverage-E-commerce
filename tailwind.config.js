/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        arabic: ['"IBM Plex Sans Arabic"', "Tahoma", "system-ui", "sans-serif"],
      },
      colors: {
        surface: {
          DEFAULT: "#FAF7F2",
          card: "#FFFFFF",
          muted: "#F1ECE2",
          sand: "#E7DFD1",
          border: "#E4DDD0",
        },
        ink: {
          DEFAULT: "#17241D",
          secondary: "#4A524C",
          muted: "#727973",
        },
        brass: {
          DEFAULT: "#B8924A",
          soft: "#F7F1E3",
          border: "#E5D3AC",
          deep: "#8C6B2D",
        },
        flavour: {
          pistachio: {
            DEFAULT: "#6B9E5E",
            soft: "#EFF6EC",
            border: "#CDE2C6",
            deep: "#3E6833",
          },
          orange: {
            DEFAULT: "#EA7B2D",
            soft: "#FFF3EB",
            border: "#FAD7BE",
            deep: "#B5520E",
          },
          peach: {
            DEFAULT: "#E88B72",
            soft: "#FFF2EE",
            border: "#F8D2C8",
            deep: "#B4543B",
          },
          lemon: {
            DEFAULT: "#D4AE2C",
            soft: "#FEFBEB",
            border: "#F6E9A8",
            deep: "#8C6F0E",
          },
          strawberry: {
            DEFAULT: "#D64560",
            soft: "#FFF0F3",
            border: "#F8C9D2",
            deep: "#A0253D",
          },
        },
      },
      boxShadow: {
        card: "0 6px 28px -8px rgba(23, 36, 29, 0.08), 0 1px 4px -1px rgba(23, 36, 29, 0.04)",
        elevated: "0 20px 50px -12px rgba(23, 36, 29, 0.16), 0 4px 12px -2px rgba(23, 36, 29, 0.06)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
    },
  },
  plugins: [],
};
