/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          light: '#FDFBF7',
          DEFAULT: '#F6F3EB',
          warm: '#EFEAE0',
          aged: '#E5DFC8',
          border: '#DED7C2',
        },
        cobalt: {
          light: '#2862E8',
          DEFAULT: '#0B3C9B',
          deep: '#07266E',
          glow: 'rgba(11, 60, 155, 0.15)',
        },
        iron: {
          light: '#353942',
          DEFAULT: '#1E2127',
          dark: '#131518',
          brass: '#C59A44',
          brassLight: '#E2B866',
          bronze: '#8C6738',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cinzel Decorative"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'press': '0 20px 40px -15px rgba(19, 21, 24, 0.25), 0 0 1px 1px rgba(19, 21, 24, 0.1)',
        'poster': '0 25px 50px -12px rgba(11, 60, 155, 0.25), 0 10px 20px -5px rgba(0, 0, 0, 0.2)',
        'ink': '0 2px 10px rgba(11, 60, 155, 0.3)',
      }
    },
  },
  plugins: [],
}
