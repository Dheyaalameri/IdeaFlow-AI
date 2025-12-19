/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nebula-bg': '#0B0B15',
        'neon-cyan': '#00F3FF',
        'neon-purple': '#BC13FE',
        'glass-border': 'rgba(255, 255, 255, 0.1)',
        'glass-surface': 'rgba(255, 255, 255, 0.05)',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'], // We will ensuring Inter is imported
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          'from': { boxShadow: '0 0 10px rgba(0, 243, 255, 0.5)' },
          'to': { boxShadow: '0 0 20px rgba(0, 243, 255, 0.8), 0 0 10px rgba(188, 19, 254, 0.5)' },
        }
      }
    },
  },
  plugins: [],
}
