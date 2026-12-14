/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        brand: ['"Saira Condensed"', '"Chakra Petch"', 'system-ui', 'sans-serif'],
        display: ['"DM Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ciel: {
          bg: '#090B10',
          surface: '#10131C',
          recessed: '#0B0E16',
          elevated: '#161B29',
          line: '#1E2538',
          sky: '#5CC8FF',
          indigo: '#5E66F2',
          crimson: '#EB1616',
        },
      },
      keyframes: {
        equalizer: {
          '0%, 100%': { transform: 'scaleY(0.32)' },
          '50%': { transform: 'scaleY(1)' },
        },
      },
      animation: {
        equalizer: 'equalizer 1.05s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
