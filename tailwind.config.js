/**
 * Tailwind CSS configuration for the Vignette application.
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
        'noxen-primary': '#5C4B51', // Earthy primary color
        'noxen-secondary': '#A69E9E', // Earthy secondary color
        'noxen-accent': '#D4B483', // Earthy accent color
        'noxen-background': '#F5F5F5', // Soft background color
        'noxen-text': '#333333', // Primary text color
        'noxen-muted': '#666666', // Muted text color
      },
      fontFamily: {
        'sans': ['Roboto', 'sans-serif'], // Primary font family
      },
      boxShadow: {
        'noxen': '0 2px 4px rgba(0, 0, 0, 0.1)', // Subtle box shadow
      },
      animation: {
        'fade-in': 'fade-in 0.3s ease-out', // Subtle fade-in animation
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
      },
    },
  },
  plugins: [],
};