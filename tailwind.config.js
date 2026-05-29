/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'vv-bg': '#f5f5f7',
        'vv-card': '#ffffff',
        'vv-green': '#1a6b3c',
        'vv-accent': '#34a85a',
        'vv-text': '#1d1d1f',
        'vv-muted': '#6e6e73',
        'vv-border': '#d2d2d7',
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': ['72px', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
        'hero-sm': ['42px', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'section': ['48px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'section-sm': ['32px', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
      },
      backdropBlur: {
        'glass': '20px',
      },
      transitionTimingFunction: {
        'natural': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'float-leaf': {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '0.7' },
          '50%': { transform: 'translateY(-20px) rotate(180deg)', opacity: '0.3' },
          '100%': { transform: 'translateY(0) rotate(360deg)', opacity: '0.7' },
        },
        'leaf-drift': {
          '0%': { transform: 'translate(0, 100vh) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.6' },
          '90%': { opacity: '0.4' },
          '100%': { transform: 'translate(var(--drift-x, 50px), -20px) rotate(var(--drift-r, 360deg))', opacity: '0' },
        },
        'count-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease forwards',
        'fade-in': 'fade-in 0.4s ease forwards',
        'float-leaf': 'float-leaf 6s ease-in-out infinite',
        'count-up': 'count-up 0.5s ease forwards',
      },
    },
  },
  plugins: [],
}
