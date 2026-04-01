export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: '#f4f1eb',
        ink: '#132028',
        bronze: '#9b6b43',
        sage: '#5f766a',
        blush: '#f6ebe2',
        border: '#e6dfd6'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 12px 30px rgba(15, 23, 42, 0.08)',
        lift: '0 22px 40px rgba(15, 23, 42, 0.12)'
      }
    }
  },
  plugins: []
};
