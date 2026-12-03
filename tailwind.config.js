/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './workspace.html',
    './js/**/*.js'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      colors: {
        canvas: '#0b192b',
        surface: '#14273f',
        elevated: '#1c344f',
        line: '#2c4964',
        'line-strong': '#3c5872',
        brand: {
          DEFAULT: '#4abde7',
          hover: '#79d5f6',
          deep: '#2065ac',
          soft: '#a6e2fa'
        }
      }
    }
  },
  plugins: []
};
