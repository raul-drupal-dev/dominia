/** @type {import('tailwindcss').Config} */
import colors from "tailwindcss/colors";

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ["Lexend", "sans-serif"],
      },
      colors: {
        // ensure default slate palette is available when extending
        slate: colors.slate,
        primary: "#33f5ff",
        "background-light": "#f5f8f8",
        "background-dark": "#0f2223",
        "surface-dark": "#161c2d",
        ink: {
          950: '#070a12',
          900: '#0b0f1a',
          850: '#0f172a',
          800: '#111b34',
        },
        neon: {
          cyan: '#35f6ff',
          magenta: '#ff4fd8',
          lime: '#b6ff4d',
          violet: '#8b5cff',
          blue: '#4d7dff',
        },
      },
      boxShadow: {
        neon: '0 0 12px rgba(53, 246, 255, 0.25)',
        neonStrong: '0 0 18px rgba(255, 79, 216, 0.3)',
      },
      borderRadius: {
        xl: '1.25rem',
        '2xl': '1.75rem',
      },
      backgroundImage: {
        grid: 'radial-gradient(circle at 1px 1px, rgba(53, 246, 255, 0.08) 1px, transparent 0)',
        glow: 'radial-gradient(circle at top, rgba(255, 79, 216, 0.12), transparent 50%), radial-gradient(circle at 30% 20%, rgba(53, 246, 255, 0.12), transparent 45%)',
      },
    },
  },
  safelist: [
    { pattern: /^bg-(ink|neon|white)(-.+)?(\/\d+)?$/ },
    { pattern: /^text-(neon|ink|slate|white)(-.+)?(\/\d+)?$/ },
    { pattern: /^border-(neon|ink|white)(-.+)?(\/\d+)?$/ },
    { pattern: /^ring-.*$/ },
    // Ensure Tailwind generates slate background utilities used via @apply or dynamic classes
    { pattern: /^bg-slate(-.*)?$/ },
  ],
  plugins: [],
};

