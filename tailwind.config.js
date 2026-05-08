/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#FF6B00",
          black: "#1A1A1A",
          beige: "#F5F5DC",
          gold: "#D4AF37",
        },
      },
      fontFamily: {
        premium: ["Outfit", "sans-serif"],
        display: ["Playfair Display", "serif"],
      },
      backgroundImage: {
        'marble': "url('/assets/white_marble_texture.png')",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'slow-zoom': 'slow-zoom 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.1)' },
        }
      }
    },
  },
  plugins: [],
}
