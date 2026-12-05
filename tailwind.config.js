/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Taken from the VALVINDO logo (its background is #0E0E10)
        ink: '#0E0E10',
        navy: { 950: '#070C1C', 900: '#0A1128', 800: '#101A3A', 700: '#18244F' },
        gold: { 100: '#F6E3A1', 300: '#E2BE5B', 500: '#C9A13B', 700: '#8E6B1F' },
        mist: '#B4BAC8',
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #F6E3A1 0%, #E2BE5B 35%, #C9A13B 65%, #8E6B1F 100%)',
      },
    },
  },
  plugins: [],
};
