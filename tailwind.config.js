/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FFF6EA',
          100: '#FFE8CC',
          200: '#FFCE94',
          300: '#FFB25C',
          400: '#FFA33F',
          500: '#FF9A23',
          600: '#E87F0E',
          700: '#C1630A',
          800: '#9A4E0E',
          900: '#7C4111',
        },
        navy: {
          50: '#F0F3F7',
          100: '#DCE3EC',
          200: '#B9C6D9',
          300: '#8DA0BC',
          400: '#62789E',
          500: '#415682',
          600: '#2C4067',
          700: '#1E3050',
          800: '#16253D',
          900: '#101D2C',
          950: '#0A131E',
        },
        surface: '#F5F6F8',
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at 25% 25%, rgba(255,154,35,0.18) 0%, rgba(255,154,35,0) 45%), radial-gradient(circle at 80% 70%, rgba(255,154,35,0.12) 0%, rgba(255,154,35,0) 50%)',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.7s ease-out both',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
};
