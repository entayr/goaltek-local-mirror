/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx,js,jsx}", "./components/**/*.{ts,tsx,js,jsx}"],
  corePlugins: {
    preflight: false, // <— отключаем reset
  },
  theme: {
    extend: {},
  },
  plugins: [],
};
