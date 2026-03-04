/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      colors: {
        'dev': {
          primary: '#C8005A',
          dark: '#8B0039',
          light: '#FF1A7B',
          neon: '#FF2D8A',
          glow: 'rgba(200,0,90,0.6)',
          bg: '#05050A',
          'bg-2': '#0a0812',
          text: '#F0E8F2',
          muted: '#8A7890',
        }
      },
      fontFamily: {
        'exo': ['"Exo 2"', 'sans-serif'],
        'orbitron': ['Orbitron', 'sans-serif'],
        'mono-tech': ['"Share Tech Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'grid-move': 'gridMove 24s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        gridMove: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '60px 60px' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(200,0,90,0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(200,0,90,0.6)' },
        },
      },
    },
  },
  plugins: [],
};
