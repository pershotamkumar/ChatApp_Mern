/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        'custom-md': { min: '1025px', max: '1400px' },
      },
    },
  },
  plugins: [],
};
