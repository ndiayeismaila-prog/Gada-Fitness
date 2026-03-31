/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        noir: '#0A0A0A',
        charbon: '#141414',
        anthracite: '#1E1E1E',
        energie: {
          DEFAULT: '#E8500A',
          dark: '#C43E08',
          light: '#FF6B2B',
        },
        acier: {
          DEFAULT: '#2A3A4A',
          clair: '#3A5060',
        },
        blanc: '#FAFAFA',
        'gris-clair': '#F2F2F2',
        'gris-moyen': '#E0E0E0',
        texte: {
          fonce: '#0A0A0A',
          moyen: '#4A4A4A',
          clair: '#8A8A8A',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        body: ['Barlow', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'fade-up': 'fadeUp 0.6s ease forwards',
        'pulse-dot': 'pulseDot 2s infinite',
        marquee: 'marquee 30s linear infinite',
        counter: 'counter 2s ease forwards',
        spin: 'spin 1s linear infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        spin: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}
