/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sand: '#faf7f2',
        clay: '#efe7dc',
        teal: { DEFAULT: '#0f766e', soft: '#14b8a6' },
        amber: { soft: '#d9a441' },
        slip: '#b45454'
      }
    }
  },
  plugins: []
}
