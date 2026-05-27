/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        'primary-dark': 'var(--primary-dark)',
        background: 'var(--background)',
        surface: 'var(--surface)',
        accent: 'var(--accent)',
        'accent-gold': 'var(--accent-gold)',
        muted: 'var(--muted)',
        border: 'var(--border)',
        foreground: 'var(--foreground)'
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(90deg, #FA7C7C 0%, #f96868 100%)',
        'gradient-gold': 'linear-gradient(90deg, #FFD700 0%, #FFA500 100%)'
      }
    },
  },
  plugins: [],
}
