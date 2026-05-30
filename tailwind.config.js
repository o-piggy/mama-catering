/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5EDE4',
        dark: '#000000',
        brick: '#9C2F1F',
        olive: '#4A5F3D',
        mustard: '#E8B923',
      },
      fontFamily: {
        brutal: ['Inter', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      boxShadow: {
        brutal: '4px 4px 0px 0px rgba(0,0,0,1)',
        'brutal-lg': '8px 8px 0px 0px rgba(0,0,0,1)',
      }
    },
  },
  plugins: [],
}
