// components/Layout/Navigation.jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/router'

const Navigation = ({ isFixed = true }) => {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const navItems = [
    { href: '/', label: 'Accueil', icon: '🏠' },
    { href: '/carte', label: 'Carte', icon: '🗺️' },
    { href: '/culture', label: 'Cultures', icon: '🎨' },
    { href: '/playlist', label: 'Playlist', icon: '🎵' },
    { href: '/solidarite', label: 'Solidarité', icon: '🤝' },
    { href: '/futur', label: 'Futur', icon: '🚀' }
  ]

  return (
    <motion.nav 
      className={`w-full z-50 ${isFixed ? 'fixed top-0' : 'relative'} bg-black/20 backdrop-blur-lg border-b border-neon-blue/20`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/">
            <motion.div 
              className="text-neon-blue font-cyber text-2xl neon-glow cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              IAI WEBJAM 2025
            </motion.div>
          </Link>

          {/* Navigation desktop */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <motion.div
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 border-transparent transition-all duration-300 cursor-pointer ${
                    router.pathname === item.href 
                      ? 'border-neon-blue bg-neon-blue/10 text-neon-blue neon-glow' 
                      : 'text-gray-300 hover:text-neon-blue hover:border-neon-blue/50'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-cyber">{item.label}</span>
                </motion.div>
              </Link>
            ))}
          </div>

          {/* Menu mobile */}
          <div className="md:hidden">
            <motion.button
              className="text-neon-blue p-2"
              onClick={() => setIsOpen(!isOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <div className={`w-6 h-6 relative transform transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                <span className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ${isOpen ? 'rotate-90 translate-y-0' : 'translate-y-2'}`} />
                <span className={`block absolute h-0.5 w-6 bg-current transition duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`} />
                <span className={`block absolute h-0.5 w-6 bg-current transform transition duration-300 ${isOpen ? '-rotate-90 translate-y-0' : '-translate-y-2'}`} />
              </div>
            </motion.button>
          </div>
        </div>

        {/* Menu mobile déroulant */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden mt-4 space-y-2"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              {navItems.map((item, index) => (
                <Link key={item.href} href={item.href}>
                  <motion.div
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg border border-transparent transition-all duration-300 cursor-pointer ${
                      router.pathname === item.href 
                        ? 'border-neon-blue bg-neon-blue/10 text-neon-blue' 
                        : 'text-gray-300 hover:text-neon-blue hover:border-neon-blue/30'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span className="font-cyber">{item.label}</span>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}

export default Navigation