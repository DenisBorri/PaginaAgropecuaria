/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        agro: {
          green: {
            DEFAULT: '#367C2B', // Verde John Deere oficial
            light: '#4EA73B',
            dark: '#26571E',
            hover: '#2E6B24',
            surface: 'rgba(54, 124, 43, 0.12)',
          },
          yellow: {
            DEFAULT: '#FFDE00', // Amarillo contrastante
            dark: '#D4B800',
          },
          dark: {
            bg: '#0D0F0D',       // Fondo principal profundo
            surface: '#141714',  // Fondo de secciones y cards
            card: '#1A1E1A',     // Card elevada
            border: '#283028',   // Bordes sutiles
            hover: '#222822',
          },
          text: {
            primary: '#F3F4F6',   // Blanco humo de alto contraste
            secondary: '#9CA3AF', // Gris para descripciones técnicas
            muted: '#6B7280',
          },
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'green-glow': '0 0 25px -5px rgba(54, 124, 43, 0.35)',
        'card-hover': '0 20px 30px -10px rgba(0, 0, 0, 0.7), 0 0 15px 0 rgba(54, 124, 43, 0.2)',
      },
    },
  },
  plugins: [],
};
