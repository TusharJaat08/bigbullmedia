/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#2BB656',
        'primary-hover': '#0CA750',
        'primary-dark': '#006B40',
        'text-primary': '#0c1019',
        'text-secondary': '#4a5267',
        'text-tertiary': '#8c95a8',
        'bg-app': '#f7f8fa',
        'bg-card': '#ffffff',
        'border': '#e6e8ec',
        'border-hover': '#cbd0db',
      }
    },
  },
  plugins: [],
}
