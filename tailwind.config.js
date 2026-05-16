/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        deep: '#041737',
        cyanGlow: '#36e4ff',
        tealGlow: '#1fe2c8'
      },
      boxShadow: {
        glow: '0 0 40px rgba(54, 228, 255, 0.25)',
        card: '0 16px 50px rgba(3, 20, 42, 0.35)'
      },
      backgroundImage: {
        gradientMesh: 'linear-gradient(120deg, rgba(3, 23, 55, 0.95), rgba(7, 77, 96, 0.84), rgba(4, 23, 55, 0.95))'
      }
    }
  },
  plugins: []
}
