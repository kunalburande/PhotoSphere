import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';
import aspectRatio from '@tailwindcss/aspect-ratio';

export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // Photography-friendly palette
      colors: {
        ink: '#0b0d10',        // primary deep color for headings and dark UI
        charcoal: '#111827',   // dark gray for surfaces
        paper: '#f8f6f4',      // warm off-white background
        gold: {
          DEFAULT: '#FFD166',
          600: '#f4bf5b',
          700: '#f0b03d'
        },
        coral: '#ef476f',      // accent
        muted: '#6b7280'       // subdued text
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
        heading: ['"Playfair Display"', 'serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        '4xl': '2rem',
      }
    },
  },
  plugins: [
    forms,
    typography,
    aspectRatio,
  ],
}
