/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette (see docs/design.md). Orange is for the Open to Work banner,
        // the one main button on a page, and (lighter) the mark under links you hover over.
        accent: '#c2410c', // signal orange: 5.2:1 on white
        primary: '#1d2433', // ink: headlines, body text, links
        secondary: '#5b6472', // graphite: dates, captions (5.9:1 on white)
        rule: '#e2e5ea', // lines between list items
        highlight: '#fdba74' // light orange: the hover mark under links, text selection, marker highlights
      },
      fontFamily: {
        // Hanken Grotesk for the interface (menu, buttons, dates, banner);
        // Newsreader for headlines and reading text. Loaded in BaseLayout.astro.
        sans: ['"Hanken Grotesk"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'Cambria', '"Times New Roman"', 'serif']
      },
      fontSize: {
        'xs': '0.75rem',
        'sm': '0.875rem', 
        'base': '1rem',
        'lg': '1.125rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem',
        '6xl': '3.75rem'
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem'
      }
    }
  },
  plugins: []
};
