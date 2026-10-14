/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Color corporativo de Floristería Expontanea
        // Uso: bg-brand, text-brand, border-brand, bg-brand-dark, bg-brand-50, etc.
        brand: {
          DEFAULT: '#de4b75',
          50: '#fdf2f5',
          100: '#fbe4ea',
          200: '#f7c9d6',
          300: '#f0a0b6',
          400: '#e8749a',
          500: '#de4b75',
          600: '#c93762',
          700: '#a82a50',
          800: '#8c2645',
          900: '#76233e',
          light: '#fbe4ea',
          dark: '#c93762',
        },
        whatsapp: {
          DEFAULT: '#25D366',
          hover: '#1EBE5D',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
