export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#f7f7f2',
        line: '#2a2a2a',
        mint: '#111111',
        clay: '#5f5f5f',
        amber: '#9a7b3f',
      },
      boxShadow: {
        soft: '0 18px 42px rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
}
