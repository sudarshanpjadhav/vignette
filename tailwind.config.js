/**
 * Tailwind CSS configuration for the Vignette project.
 * Follows the Noxen CSS design system with earthy tones, minimal styles, and intent-based UI.
 */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './public/index.html',
  ],
  theme: {
    extend: {
      colors: {
        'noxen-primary': '#5C4B51',
        'noxen-secondary': '#8C7F7E',
        'noxen-accent': '#B8A9A6',
        'noxen-background': '#F5F5F5',
        'noxen-error': '#E74C3C',
      },
      fontFamily: {
        'noxen-body': ['Roboto', 'sans-serif'],
        'noxen-heading': ['Playfair Display', 'serif'],
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-up': 'slide-up 0.3s ease-out',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};