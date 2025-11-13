/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        'card': '0px 4px 12px rgba(0, 0, 0, 0.05)',
        'hover': '0px 8px 24px rgba(0, 0, 0, 0.12)',
      },
      colors: {
        'primary': {
          DEFAULT: '#2563eb',
          'light': '#3b82f6',
        },
        'accent': {
          DEFAULT: '#f3f4f6',
          'light': '#f9fafb',
        },
        'background': {
          'off': '#f8fafc',
        },
      },
    },
  },
  plugins: [],
}