/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        win: {
          bg: '#f3f3f3',
          sidebar: '#fafafa',
          header: '#ffffff',
          border: '#e0e0e0',
          accent: '#0078d4',
          'accent-hover': '#106ebe',
          'accent-light': '#cce4f7',
          select: '#cce4f7',
          hover: '#e8e8e8',
          text: '#202020',
          'text-secondary': '#616161',
          'text-disabled': '#a0a0a0',
          ribbon: '#f9f9f9',
        },
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
