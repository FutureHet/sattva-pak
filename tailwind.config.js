/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#FAF6F0',
        parchment: '#F2EAE0',
        terracotta: {
          DEFAULT: '#9C4128',
          dark: '#7F321E',
          light: '#B6583E',
        },
        gold: {
          DEFAULT: '#C29B52',
          light: '#D4B474',
          dark: '#9F7D3B',
        },
        espresso: '#2A211C',
        taupe: '#6B5B53',
        sand: '#E0D5C8',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        wordmark: '0.24em',
      },
      boxShadow: {
        editorial: '0 20px 50px -24px rgba(42, 33, 28, 0.16)',
        card: '0 10px 30px -18px rgba(42, 33, 28, 0.12)',
      },
    },
  },
  plugins: [],
};
