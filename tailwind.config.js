/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta AURÉL
        black: '#111314',
        white: '#FFFFFF',
        gold: {
          DEFAULT: '#C9A66B',
          hover: '#b08d55', // Un tono un poco más oscuro para hovers
          light: 'rgba(201, 166, 107, 0.1)', // Para fondos suaves
        },
        gray: {
          soft: '#F3F4F5',
          dark: '#1a1c1d',
        }
      },
      fontFamily: {
        // Inter para cuerpo, Playfair Display para títulos en itálica
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      // Animaciones personalizadas
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInBottom: {
          '0%': { transform: 'translateY(1rem)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-in': 'slideInBottom 0.5s ease-out forwards',
      }
    },
  },
  plugins: [],
}