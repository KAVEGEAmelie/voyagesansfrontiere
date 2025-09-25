// components/Sections/HeroSection.jsx
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Globe3D from '../3d/Globe3D'
import ParticleSystem from '../3d/ParticleSystem'
import LoadingSpinner from '../ui/LoadingSpinner'
import GlowButton from '../ui/GlowButton'

const HeroSection = ({
  title,
  subtitle,
  description,
  ctaText = "Explorer",
  ctaLink = "#",
  showGlobe = false,
  showParticles = true,
  backgroundType = "gradient", // "gradient", "particles", "video"
  variant = "default", // "default", "cyber", "minimal"
  className = ""
}) => {
  const [titleWords, setTitleWords] = useState([])

  // Diviser le titre en mots pour l'animation
  useEffect(() => {
    if (title) {
      setTitleWords(title.split(' '))
    }
  }, [title])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 100
      }
    }
  }

  const wordVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        type: "spring",
        damping: 15
      }
    })
  }

  const backgroundClasses = {
    gradient: "bg-gradient-to-br from-black via-cyber-dark to-black",
    particles: "bg-black",
    video: "bg-black relative overflow-hidden"
  }

  const variantClasses = {
    default: "text-center",
    cyber: "text-center relative",
    minimal: "text-left max-w-4xl"
  }

  return (
    <section className={`
      min-h-screen flex items-center justify-center relative
      ${backgroundClasses[backgroundType]}
      ${variantClasses[variant]}
      ${className}
    `}>
      {/* Fond de particules */}
      {showParticles && backgroundType === "particles" && (
        <div className="absolute inset-0 opacity-30">
          <ParticleSystem 
            type="floating" 
            particleCount={80}
            width="100vw"
            height="100vh"
          />
        </div>
      )}

      {/* Contenu principal */}
      <div className="relative z-10 px-8 w-full max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Contenu textuel */}
          <motion.div className={variant === "minimal" ? "order-1" : "order-1 lg:order-1"}>
            {/* Titre animé */}
            {title && (
              <motion.div className="mb-8">
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                  {titleWords.map((word, index) => (
                    <motion.span
                      key={index}
                      custom={index}
                      variants={wordVariants}
                      className={`
                        inline-block font-cyber text-4xl md:text-6xl lg:text-7xl font-bold
                        ${variant === "cyber" ? "neon-glow text-neon-blue" : "text-white"}
                        ${index % 2 === 1 ? "text-neon-purple" : ""}
                      `}
                      style={{
                        transformOrigin: "center bottom"
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Sous-titre */}
            {subtitle && (
              <motion.h2
                variants={itemVariants}
                className={`
                  text-xl md:text-2xl lg:text-3xl mb-8 font-light
                  ${variant === "cyber" ? "text-neon-pink" : "text-gray-300"}
                `}
              >
                {subtitle}
              </motion.h2>
            )}

            {/* Description */}
            {description && (
              <motion.p
                variants={itemVariants}
                className="text-lg md:text-xl text-gray-300 leading-relaxed mb-12 max-w-2xl mx-auto lg:mx-0"
              >
                {description}
              </motion.p>
            )}

            {/* Call to Action */}
            {ctaText && (
              <motion.div
                variants={itemVariants}
                className="flex gap-6 justify-center lg:justify-start"
              >
                <motion.a
                  href={ctaLink}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-block"
                >
                  <GlowButton
                    size="lg"
                    variant={variant === "cyber" ? "primary" : "outline"}
                    className="px-8 py-4 text-lg"
                  >
                    {ctaText}
                  </GlowButton>
                </motion.a>

                {variant === "cyber" && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 text-lg font-cyber text-neon-blue border-2 border-neon-blue/50 rounded-lg hover:bg-neon-blue/10 transition-all duration-300"
                  >
                    En Savoir Plus
                  </motion.button>
                )}
              </motion.div>
            )}

            {/* Statistiques rapides (variant cyber) */}
            {variant === "cyber" && (
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-3 gap-8 mt-16 text-center"
              >
                <div>
                  <div className="text-3xl font-cyber text-neon-blue neon-glow">195</div>
                  <div className="text-sm text-gray-400">Pays</div>
                </div>
                <div>
                  <div className="text-3xl font-cyber text-neon-purple neon-glow">7000+</div>
                  <div className="text-sm text-gray-400">Langues</div>
                </div>
                <div>
                  <div className="text-3xl font-cyber text-neon-pink neon-glow">8B</div>
                  <div className="text-sm text-gray-400">Humains</div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Globe 3D ou contenu visuel */}
          <motion.div 
            className={variant === "minimal" ? "order-2" : "order-2 lg:order-2"}
            variants={itemVariants}
          >
            {showGlobe && (
              <div className="flex justify-center">
                <motion.div
                  animate={{ 
                    rotateY: [0, 360],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    rotateY: { duration: 20, repeat: Infinity, ease: "linear" },
                    scale: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                  }}
                >
                  <Globe3D 
                    width={400} 
                    height={400}
                    enableOrbitControls={true}
                    showWireframe={variant === "cyber"}
                    onPointClick={(point) => console.log('Point clicked:', point)}
                  />
                </motion.div>
              </div>
            )}

            {!showGlobe && variant === "cyber" && (
              <div className="relative">
                {/* Panneau holographique */}
                <motion.div
                  className="w-96 h-96 mx-auto relative"
                  animate={{ 
                    rotateY: [-5, 5, -5],
                    rotateX: [-2, 2, -2]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 rounded-3xl border-2 border-neon-blue/50 backdrop-blur-xl">
                    <div className="p-8 h-full flex flex-col justify-center items-center text-center">
                      <div className="text-6xl mb-4">🌍</div>
                      <h3 className="text-2xl font-cyber text-neon-blue mb-4">
                        Interface Holographique
                      </h3>
                      <p className="text-gray-300">
                        Explorez l'humanité connectée à travers notre vision futuriste
                      </p>
                      
                      {/* Effet de scan */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-blue/20 to-transparent h-8"
                        animate={{ y: [0, 320, 0] }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "linear"
                        }}
                      />
                    </div>
                  </div>
                  
                  {/* Coins holographiques */}
                  <div className="absolute -top-2 -left-2 w-6 h-6 border-l-2 border-t-2 border-neon-blue"></div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 border-r-2 border-t-2 border-neon-blue"></div>
                  <div className="absolute -bottom-2 -left-2 w-6 h-6 border-l-2 border-b-2 border-neon-blue"></div>
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 border-r-2 border-b-2 border-neon-blue"></div>
                </motion.div>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Indicateur de scroll */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ 
          duration: 2, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      >
        <div className="w-6 h-10 border-2 border-neon-blue rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-neon-blue rounded-full mt-2"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </motion.div>
    </section>
  )
}

export default HeroSection