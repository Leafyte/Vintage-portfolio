/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          light: '#FAF6EE',
          DEFAULT: '#E9DCC3',
          cream: '#F3EBDD',
          aged: '#DFCEB0',
          dark: '#D0BD9C',
        },
        ink: {
          light: '#3C4751',
          DEFAULT: '#252D35',
          deep: '#181E24',
          sepia: '#3A312A',
        },
        vintage: {
          teal: '#286F70',
          'teal-dark': '#1C5051',
          'teal-light': '#3B8B8C',
          indigo: '#244E78',
          'indigo-dark': '#1A3959',
          'indigo-light': '#35689B',
          orange: '#B95B37',
          'orange-dark': '#944728',
          'orange-light': '#D4714C',
          olive: '#74764B',
          'olive-dark': '#555734',
          'olive-light': '#8F9261',
          terracotta: '#A65C48',
          'terracotta-dark': '#834635',
          gold: '#C49A45',
        },
      },
      fontFamily: {
        serif: ['var(--font-metal-mania)', 'Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        display: ['var(--font-metal-mania)', 'Playfair Display', 'serif'],
        poster: ['Oswald', 'Impact', 'sans-serif'],
        sans: ['var(--font-trade-winds)', 'Plus Jakarta Sans', 'Inter', '-apple-system', 'sans-serif'],
        handwriting: ['var(--font-metal-mania)', 'Caveat', 'cursive'],
        mono: ['Space Mono', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'vintage-sm': '2px 3px 0 #252D35',
        'vintage-md': '4px 5px 0 #252D35',
        'vintage-lg': '6px 8px 0 #252D35',
        'paper-pressed': 'inset 0 1px 4px rgba(37, 45, 53, 0.12)',
        'plate': '0 4px 14px rgba(37, 45, 53, 0.08), 0 1px 3px rgba(37, 45, 53, 0.06)',
      },
      borderRadius: {
        'vintage': '2px',
        'plate': '4px',
      },
    },
  },
  plugins: [],
};

