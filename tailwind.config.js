/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#442A1B',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#D17E1F',
          foreground: '#FFFFFF',
        },
      },
    },
  },
  plugins: [],
}

