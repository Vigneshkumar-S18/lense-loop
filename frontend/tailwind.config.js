/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          950: '#140B29',
          900: '#1E123B',
          800: '#2A1854',
          700: '#3D227D',
          600: '#5B32B4',
          500: '#6D3DF2',
          100: '#EFEAFE',
          50: '#F7F5FF',
        },
        accent: {
          500: '#FF981A',
          600: '#E88308',
          100: '#FFF3E0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(20, 11, 41, 0.06)',
        float: '0 12px 32px -4px rgba(30, 18, 59, 0.16)',
      },
    },
  },
  plugins: [],
}
