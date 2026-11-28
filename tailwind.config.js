/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#08080a',
        surface: '#101013',
        'surface-elevated': '#18181d',
        navy: '#141418',
        ink: '#f3f1ec',
        'ink-secondary': '#a3a098',
        'ink-muted': '#6e6c66',
        violet: {
          accent: '#d4b483',
        },
        blue: {
          accent: '#b39567',
        },
        cyan: {
          accent: '#d6d2c8',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
