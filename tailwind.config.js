/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cinema: {
          DEFAULT: '#08090C',
          elevated: '#111318',
          panel: '#161920',
          line: 'rgba(255, 255, 255, 0.10)',
        },
        paper: {
          DEFAULT: '#F5F4F0',
          deep: '#ECEAE3',
          card: '#FFFFFF',
          line: 'rgba(13, 17, 23, 0.11)',
        },
        ink: {
          DEFAULT: '#0D1117',
          muted: '#525866',
          subtle: '#59606D',
        },
        brand: {
          blue: '#2F80F6',
          btn: '#1D6CE0',
          blueHover: '#165CC4',
          amber: '#F7A221',
          amberDark: '#9E5F04',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      letterSpacing: {
        display: '-0.03em',
        tightish: '-0.015em',
      },
      borderRadius: {
        editorial: '4px',
        frame: '10px',
      },
    },
  },
  plugins: [],
};
