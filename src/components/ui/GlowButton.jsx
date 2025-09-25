// components/UI/GlowButton.jsx
import { motion } from 'framer-motion'

const GlowButton = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  className = '',
  disabled = false,
  ...props 
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-neon-blue to-neon-purple border-neon-blue',
    secondary: 'bg-gradient-to-r from-neon-purple to-neon-pink border-neon-purple',
    outline: 'bg-transparent border-neon-blue text-neon-blue hover:bg-neon-blue/10'
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl'
  }

  return (
    <motion.button
      className={`
        font-cyber border-2 rounded-lg transition-all duration-300
        ${variants[variant]} ${sizes[size]} ${className}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 active:scale-95'}
        ${variant !== 'outline' ? 'text-white shadow-lg hover:shadow-neon' : ''}
      `}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default GlowButton