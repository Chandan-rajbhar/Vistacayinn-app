import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        heading: ['Outfit', 'sans-serif'],
      },
      colors: {
        vc: {
          primary: '#202020',
          secondary: '#636363',
          tertiary: '#757673',
          muted: '#878885',
          orange: '#e97200',
          'orange-hover': '#cd6400',
          surface: '#ffffff',
          canvas: '#f7f7f7',
          subtle: '#f0f0f0',
          border: 'rgba(0, 0, 0, 0.08)',
          link: '#0073CB',
          success: '#008C36',
          error: '#C32727',
          warning: '#ee6b00',
        },
      },
      boxShadow: {
        card: '0 2px 12px rgba(0, 0, 0, 0.06)',
        nav: '0 -2px 16px rgba(0, 0, 0, 0.06)',
        phone: '0 20px 60px rgba(0, 0, 0, 0.14)',
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        vistacay: {
          primary: '#e97200',
          secondary: '#636363',
          accent: '#e97200',
          neutral: '#202020',
          'base-100': '#ffffff',
          'base-200': '#f7f7f7',
          'base-300': '#ebebeb',
        },
      },
    ],
    base: false,
    logs: false,
  },
};
