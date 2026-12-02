/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Archivo"', '"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        paper: {
          DEFAULT: '#ECECE6',
          elevated: '#E3E3DC',
          bright: '#F4F4EF',
        },
        ink: {
          DEFAULT: '#0F0F0E',
          primary: '#0F0F0E',
          secondary: '#3A3A36',
          muted: '#575750',
        },
        rule: {
          DEFAULT: '#B8B8B0',
          strong: '#0F0F0E',
          subtle: '#D2D2CA',
        },
        chartreuse: {
          DEFAULT: '#D6FF2B',
          hover: '#C4F015',
        },
        signal: {
          DEFAULT: '#DC2626',
          accessible: '#B91C1C',
        },
      },
    },
  },
  plugins: [],
}
