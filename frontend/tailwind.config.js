/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FB5755',
        'primary-dark': '#E91228',
        background: '#F7F8FA',
        surface: '#FFFFFF',
      },
    },
  },
  plugins: [],
}
