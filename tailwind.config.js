/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFFBF5',
          100: '#FFE4E1',
          200: '#FFC2C2',
          300: '#FF9F9F',
          400: '#FF7A7A',
          500: '#FF5252',
          600: '#E53935',
          700: '#C62828',
          800: '#A32020',
          900: '#801818',
        },
        secondary: {
          50: '#F0F9FF',
          100: '#E0F4FF',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
        },
        warm: {
          50: '#FFF8F0',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F97316',
        },
      },
      fontFamily: {
        sans: ['Microsoft YaHei', 'Source Han Sans SC', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
