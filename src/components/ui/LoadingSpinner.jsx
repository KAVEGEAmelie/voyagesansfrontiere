// components/UI/LoadingSpinner.jsx
const LoadingSpinner = ({ size = 'md', color = 'neon-blue' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  }

  return (
    <div className="flex items-center justify-center">
      <div 
        className={`${sizeClasses[size]} animate-spin`}
        style={{ 
          border: `3px solid transparent`,
          borderTop: `3px solid var(--${color})`,
          borderRadius: '50%',
          boxShadow: `0 0 20px var(--${color})`
        }}
      />
    </div>
  )
}

export default LoadingSpinner