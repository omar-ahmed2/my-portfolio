/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        lime: 'var(--lime)',
        orange: 'var(--orange)',
        ink: 'var(--ink)',
        mut: 'var(--mut)',
        page: 'var(--bg)',
      },
      fontFamily: {
        thmd: ['ThmD', 'serif'],
        thmt: ['ThmT', 'serif'],
        thms: ['ThmS', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
