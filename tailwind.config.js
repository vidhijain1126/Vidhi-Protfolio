/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Eye-comfort light mode colors
        comfort: {
          bg: '#fefefe',
          surface: '#f8f9fa',
          border: '#e9ecef',
          text: {
            primary: '#2d3748',
            secondary: '#4a5568',
            muted: '#718096'
          }
        }
      }
    },
  },
  plugins: [],
};
