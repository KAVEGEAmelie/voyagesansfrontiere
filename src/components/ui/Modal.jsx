// components/UI/Modal.jsx
import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { createPortal } from 'react-dom'

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md', // 'sm', 'md', 'lg', 'xl', 'full'
  variant = 'default', // 'default', 'cyber', 'hologram'
  showCloseButton = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  className = ''
}) => {
  const modalRef = useRef(null)

  // Gestion de la fermeture avec Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && closeOnEscape && isOpen) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden' // Empêcher le scroll
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, closeOnEscape, onClose])

  // Focus trap dans la modal
  useEffect(() => {
    if (isOpen && modalRef.current) {
      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      if (focusableElements.length > 0) {
        focusableElements[0].focus()
      }
    }
  }, [isOpen])

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget && closeOnOverlayClick) {
      onClose()
    }
  }

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-full mx-4'
  }

  const variantStyles = {
    default: {
      overlay: 'bg-black/80',
      modal: 'bg-cyber-dark border border-gray-700',
      header: 'border-b border-gray-700'
    },
    cyber: {
      overlay: 'bg-black/90 backdrop-blur-sm',
      modal: 'bg-gradient-to-br from-cyber-dark to-cyber-gray border-2 border-neon-blue shadow-neon',
      header: 'border-b-2 border-neon-blue'
    },
    hologram: {
      overlay: 'bg-black/70 backdrop-blur-lg',
      modal: 'bg-black/40 border-2 border-neon-purple backdrop-blur-xl shadow-neon-lg',
      header: 'border-b border-neon-purple/50'
    }
  }

  const style = variantStyles[variant]

  if (!isOpen) return null

  const modalContent = (
    <AnimatePresence>
      <motion.div
        className={`fixed inset-0 z-[9999] flex items-center justify-center p-4 ${style.overlay}`}
        onClick={handleOverlayClick}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          ref={modalRef}
          className={`
            w-full ${sizeClasses[size]} rounded-2xl overflow-hidden
            ${style.modal} ${className}
          `}
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 50 }}
          transition={{ 
            type: "spring", 
            damping: 25, 
            stiffness: 300 
          }}
        >
          {/* Header */}
          {(title || showCloseButton) && (
            <div className={`flex items-center justify-between p-6 ${style.header}`}>
              {title && (
                <h2 className={`text-2xl font-cyber ${
                  variant === 'cyber' ? 'text-neon-blue neon-glow' :
                  variant === 'hologram' ? 'text-neon-purple neon-glow' :
                  'text-white'
                }`}>
                  {title}
                </h2>
              )}
              
              {showCloseButton && (
                <motion.button
                  onClick={onClose}
                  className={`
                    p-2 rounded-full transition-all duration-200
                    ${variant === 'cyber' ? 'text-neon-blue hover:bg-neon-blue/20' :
                      variant === 'hologram' ? 'text-neon-purple hover:bg-neon-purple/20' :
                      'text-gray-400 hover:text-white hover:bg-gray-700'
                    }
                  `}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Fermer la modal"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M18 6L6 18M6 6L18 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.button>
              )}
            </div>
          )}

          {/* Content */}
          <div className="p-6">
            {children}
          </div>

          {/* Effet de bordure animée pour variant hologram */}
          {variant === 'hologram' && (
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 border-2 border-transparent bg-gradient-to-r from-neon-purple via-neon-pink to-neon-purple bg-clip-border rounded-2xl animate-pulse" />
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )

  // Utiliser un portal pour rendre la modal à la racine du DOM
  return typeof window !== 'undefined' 
    ? createPortal(modalContent, document.body)
    : null
}

// Hook personnalisé pour gérer l'état de la modal
export const useModal = (initialState = false) => {
  const [isOpen, setIsOpen] = useState(initialState)

  const openModal = () => setIsOpen(true)
  const closeModal = () => setIsOpen(false)
  const toggleModal = () => setIsOpen(!isOpen)

  return {
    isOpen,
    openModal,
    closeModal,
    toggleModal
  }
}

// Composant Modal de confirmation
export const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Confirmation",
  message = "Êtes-vous sûr de vouloir continuer ?",
  confirmText = "Confirmer",
  cancelText = "Annuler",
  variant = "cyber",
  isDestructive = false
}) => {
  const handleConfirm = () => {
    onConfirm()
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      variant={variant}
      size="sm"
    >
      <div className="text-center">
        <p className="text-gray-300 mb-6 text-lg leading-relaxed">
          {message}
        </p>
        
        <div className="flex gap-4 justify-center">
          <motion.button
            onClick={onClose}
            className="px-6 py-3 bg-transparent border-2 border-gray-600 text-gray-300 rounded-lg font-cyber hover:bg-gray-600/20 transition-all duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {cancelText}
          </motion.button>
          
          <motion.button
            onClick={handleConfirm}
            className={`
              px-6 py-3 border-2 rounded-lg font-cyber transition-all duration-200
              ${isDestructive 
                ? 'bg-red-600 border-red-500 text-white hover:bg-red-700' 
                : 'bg-gradient-to-r from-neon-blue to-neon-purple border-neon-blue text-white hover:shadow-neon'
              }
            `}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {confirmText}
          </motion.button>
        </div>
      </div>
    </Modal>
  )
}

// Composant Modal d'information
export const InfoModal = ({
  isOpen,
  onClose,
  title = "Information",
  message,
  variant = "hologram"
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      variant={variant}
      size="md"
    >
      <div className="text-center">
        <div className="mb-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neon-blue/20 flex items-center justify-center">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              className="text-neon-blue"
            >
              <path
                d="M12 16V12M12 8H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
        
        <p className="text-gray-300 mb-6 text-lg leading-relaxed">
          {message}
        </p>
        
        <motion.button
          onClick={onClose}
          className="px-8 py-3 bg-gradient-to-r from-neon-blue to-neon-purple border-2 border-neon-blue text-white rounded-lg font-cyber hover:shadow-neon transition-all duration-200"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Compris
        </motion.button>
      </div>
    </Modal>
  )
}

export default Modal