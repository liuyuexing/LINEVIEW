/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#2C5FDF',
        'dark-gray': '#333333',
        'light-gray': '#F5F7FA',
        'success': '#52C41A',
        'warning': '#FA8C16',
        'error': '#F5222D',
      },
      fontFamily: {
        'sans': ['Segoe UI', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
