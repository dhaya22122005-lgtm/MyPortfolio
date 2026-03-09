module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        'ink-black': '#000000',
        'ink-dark': '#111111',
        'ink-gray': '#1a1a1a',
        'paper-white': '#f5f5f5',
        'seal-red': '#b91c1c',
      },
      fontFamily: {
        'serif': ['"Playfair Display"', 'Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'smoke': 'smoke 20s ease-in-out infinite',
        'smoke-rise': 'smokeRise 15s ease-out infinite',
        'drift': 'drift 25s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'brush-stroke': 'brushStroke 2s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'slide-in-right': 'slideInRight 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        smoke: {
          '0%, 100%': { 
            transform: 'translateX(0) translateY(0) scale(1)',
            opacity: 0.1 
          },
          '25%': { 
            transform: 'translateX(50px) translateY(-30px) scale(1.1)',
            opacity: 0.15 
          },
          '50%': { 
            transform: 'translateX(-40px) translateY(-20px) scale(0.95)',
            opacity: 0.1 
          },
          '75%': { 
            transform: 'translateX(30px) translateY(-40px) scale(1.05)',
            opacity: 0.12 
          },
        },
        smokeRise: {
          '0%': { 
            transform: 'translateY(100%) scale(0.5)',
            opacity: 0 
          },
          '50%': { 
            opacity: 0.15 
          },
          '100%': { 
            transform: 'translateY(-100%) scale(1.2)',
            opacity: 0 
          },
        },
        drift: {
          '0%, 100%': { 
            transform: 'translateX(0) translateY(0)',
            opacity: 0.1 
          },
          '33%': { 
            transform: 'translateX(30px) translateY(-20px)',
            opacity: 0.15 
          },
          '66%': { 
            transform: 'translateX(-20px) translateY(20px)',
            opacity: 0.08 
          },
        },
        pulseGlow: {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(181, 28, 28, 0.3)',
            opacity: 0.8 
          },
          '50%': { 
            boxShadow: '0 0 40px rgba(181, 28, 28, 0.6)',
            opacity: 1 
          },
        },
        brushStroke: {
          '0%': { 
            strokeDashoffset: '1000' 
          },
          '100%': { 
            strokeDashoffset: '0' 
          },
        },
        slideInLeft: {
          '0%': { 
            transform: 'translateX(-100%)' 
          },
          '100%': { 
            transform: 'translateX(0)' 
          },
        },
        slideInRight: {
          '0%': { 
            transform: 'translateX(100%)' 
          },
          '100%': { 
            transform: 'translateX(0)' 
          },
        },
        fadeIn: {
          '0%': { 
            opacity: 0 
          },
          '100%': { 
            opacity: 1 
          },
        },
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(var(--tw-gradient-stops))',
        'ink-texture': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
    }
  },
  plugins: [],
}

