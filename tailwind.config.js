/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs néon principales
        'neon-blue': '#00f5ff',
        'neon-purple': '#bf00ff',
        'neon-pink': '#ff0080',
        'neon-green': '#00ff80',
        'neon-orange': '#ffaa00',
        'neon-cyan': '#00ffff',
        'neon-magenta': '#ff00ff',
        'neon-lime': '#00ff00',
        
        // Couleurs sombres cyber
        'cyber-dark': '#0a0a0a',
        'cyber-gray': '#1a1a1a',
        'cyber-light': '#2a2a2a',
        
        // Dégradés prédéfinis
        'gradient-cyber': 'linear-gradient(45deg, #00f5ff, #bf00ff)',
        'gradient-purple': 'linear-gradient(45deg, #bf00ff, #ff0080)',
        'gradient-blue': 'linear-gradient(45deg, #00f5ff, #0080ff)',
        'gradient-rainbow': 'linear-gradient(45deg, #00f5ff, #bf00ff, #ff0080, #ffaa00)',
      },
      
      fontFamily: {
        'cyber': ['Orbitron', 'monospace'],
        'modern': ['Exo 2', 'sans-serif'],
        'display': ['Orbitron', 'monospace'],
        'body': ['Exo 2', 'sans-serif'],
      },
      
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
        'cyber-xs': ['0.75rem', { lineHeight: '1rem', letterSpacing: '0.025em' }],
        'cyber-sm': ['0.875rem', { lineHeight: '1.25rem', letterSpacing: '0.025em' }],
        'cyber-base': ['1rem', { lineHeight: '1.5rem', letterSpacing: '0.025em' }],
        'cyber-lg': ['1.125rem', { lineHeight: '1.75rem', letterSpacing: '0.025em' }],
        'cyber-xl': ['1.25rem', { lineHeight: '1.75rem', letterSpacing: '0.05em' }],
      },
      
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
        '144': '36rem',
      },
      
      animation: {
        // Animations principales
        'glow': 'glow 2s ease-in-out infinite alternate',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 2s infinite',
        
        // Rotations
        'spin-slow': 'spin 3s linear infinite',
        'spin-fast': 'spin 0.5s linear infinite',
        'spin-reverse': 'spin-reverse 2s linear infinite',
        
        // Effets spéciaux
        'shimmer': 'shimmer 2s linear infinite',
        'slide-in': 'slide-in 0.8s ease-out',
        'slide-out': 'slide-out 0.8s ease-in',
        'fade-in-up': 'fade-in-up 0.8s ease-out',
        'fade-in-down': 'fade-in-down 0.8s ease-out',
        'scale-in': 'scale-in 0.5s ease-out',
        'scale-out': 'scale-out 0.5s ease-in',
        
        // Animations de texte
        'typing': 'typing 3s steps(20) 1s both',
        'blink': 'blink 1s infinite',
        'text-shimmer': 'text-shimmer 3s ease-in-out infinite',
        
        // Animations de particules
        'particle-float': 'particle-float 8s linear infinite',
        'particle-glow': 'particle-glow 2s ease-in-out infinite alternate',
        
        // Animations de bordure
        'border-glow': 'border-glow 3s ease-in-out infinite',
        'border-rotate': 'border-rotate 4s linear infinite',
      },
      
      keyframes: {
        glow: {
          '0%': {
            textShadow: '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor'
          },
          '100%': {
            textShadow: '0 0 20px currentColor, 0 0 30px currentColor, 0 0 40px currentColor'
          }
        },
        'glow-pulse': {
          '0%, 100%': {
            boxShadow: '0 0 20px currentColor'
          },
          '50%': {
            boxShadow: '0 0 40px currentColor'
          }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        'spin-reverse': {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' }
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        },
        'slide-in': {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' }
        },
        'slide-out': {
          '0%': { transform: 'translateX(0)', opacity: '1' },
          '100%': { transform: 'translateX(100%)', opacity: '0' }
        },
        'fade-in-up': {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        'fade-in-down': {
          '0%': { transform: 'translateY(-30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        'scale-in': {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        'scale-out': {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(0)', opacity: '0' }
        },
        typing: {
          '0%': { width: '0' },
          '50%': { width: '100%' },
          '100%': { width: '100%' }
        },
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' }
        },
        'text-shimmer': {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' }
        },
        'particle-float': {
          '0%': { 
            transform: 'translateY(100vh) rotate(0deg)',
            opacity: '0'
          },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { 
            transform: 'translateY(-10vh) rotate(360deg)',
            opacity: '0'
          }
        },
        'particle-glow': {
          '0%': { opacity: '0.3', transform: 'scale(1)' },
          '100%': { opacity: '1', transform: 'scale(1.2)' }
        },
        'border-glow': {
          '0%, 100%': { 
            borderColor: 'rgba(0, 245, 255, 0.3)',
            boxShadow: '0 0 20px rgba(0, 245, 255, 0.2)'
          },
          '50%': { 
            borderColor: 'rgba(0, 245, 255, 0.8)',
            boxShadow: '0 0 40px rgba(0, 245, 255, 0.5)'
          }
        },
        'border-rotate': {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' }
        }
      },
      
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-cyber': 'linear-gradient(45deg, #00f5ff, #bf00ff)',
        'gradient-purple': 'linear-gradient(45deg, #bf00ff, #ff0080)',
        'gradient-blue': 'linear-gradient(45deg, #00f5ff, #0080ff)',
        'gradient-rainbow': 'linear-gradient(45deg, #00f5ff, #bf00ff, #ff0080, #ffaa00)',
        'shimmer': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
      },
      
      boxShadow: {
        'neon-sm': '0 0 10px currentColor',
        'neon': '0 0 20px currentColor',
        'neon-lg': '0 0 40px currentColor',
        'neon-xl': '0 0 60px currentColor',
        'cyber': '0 0 30px rgba(0, 245, 255, 0.3)',
        'cyber-lg': '0 0 50px rgba(0, 245, 255, 0.5)',
        'inset-neon': 'inset 0 0 20px rgba(0, 245, 255, 0.2)',
      },
      
      backdropBlur: {
        'xs': '2px',
      },
      
      borderRadius: {
        'cyber': '15px',
        'cyber-lg': '25px',
      },
      
      screens: {
        'xs': '475px',
        '3xl': '1600px',
        '4xl': '2000px',
      },
      
      zIndex: {
        '100': '100',
        '1000': '1000',
      },
      
      transitionDuration: {
        '2000': '2000ms',
        '3000': '3000ms',
      },
      
      scale: {
        '102': '1.02',
        '103': '1.03',
        '97': '0.97',
        '98': '0.98',
      },
    },
  },
  plugins: [
    // Plugin pour les utilitaires personnalisés
    function({ addUtilities, theme, variants }) {
      const newUtilities = {
        '.text-glow': {
          textShadow: '0 0 10px currentColor, 0 0 20px currentColor, 0 0 30px currentColor',
        },
        '.text-glow-sm': {
          textShadow: '0 0 5px currentColor, 0 0 10px currentColor',
        },
        '.text-glow-lg': {
          textShadow: '0 0 15px currentColor, 0 0 30px currentColor, 0 0 45px currentColor',
        },
        '.backdrop-blur-cyber': {
          backdropFilter: 'blur(20px)',
        },
        '.glass': {
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        },
        '.glass-dark': {
          background: 'rgba(0, 0, 0, 0.3)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        },
        '.cyber-border': {
          border: '2px solid transparent',
          backgroundImage: 'linear-gradient(black, black), linear-gradient(45deg, #00f5ff, #bf00ff)',
          backgroundOrigin: 'border-box',
          backgroundClip: 'content-box, border-box',
        },
        '.holographic': {
          background: 'linear-gradient(135deg, rgba(0, 245, 255, 0.1), rgba(191, 0, 255, 0.1))',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 245, 255, 0.3)',
        },
        '.perspective-1000': {
          perspective: '1000px',
        },
        '.transform-style-3d': {
          transformStyle: 'preserve-3d',
        },
        '.backface-hidden': {
          backfaceVisibility: 'hidden',
        },
      }
      
      addUtilities(newUtilities)
    },
  ],
  // Mode sombre par défaut
  darkMode: 'class',
  // Purge CSS pour la production
  purge: {
    enabled: process.env.NODE_ENV === 'production',
    content: [
      './pages/**/*.{js,ts,jsx,tsx}',
      './components/**/*.{js,ts,jsx,tsx}',
      './src/**/*.{js,ts,jsx,tsx}',
    ],
    options: {
      safelist: [
        'animate-glow',
        'animate-float',
        'animate-pulse',
        'text-neon-blue',
        'text-neon-purple',
        'text-neon-pink',
        'neon-glow',
        /^animate-/,
        /^text-neon-/,
      ],
    },
  },
}