/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Manuscript palette — ink on warm cream
        cream: {
          50: '#FDFBF6',
          100: '#FAF7F2',  // page background
          200: '#F2EDE2',  // surface tint
          300: '#E8E1D5',  // borders / dividers
        },
        ink: {
          DEFAULT: '#1A1A1A',
          soft: '#5C5751',
          faint: '#8A857E',
        },
        rust: {
          DEFAULT: '#9C3D27',
          50: '#F4E9E3',
          soft: '#B85C38',
        },
      },
      fontFamily: {
        // Display serif for headings & prose, mono for metadata/labels
        serif: ['Newsreader', 'Charter', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        prose: '68ch',
        page: '1100px',
      },
      letterSpacing: {
        marg: '0.18em',  // marginalia caps spacing
      },
    },
  },
  plugins: [],
};
