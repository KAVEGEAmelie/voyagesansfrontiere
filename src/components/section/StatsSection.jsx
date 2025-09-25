// components/Sections/StatsSection.jsx
import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

const CounterAnimation = ({ value, duration = 2, prefix = "", suffix = "" }) => {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const counterRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let startTime = null
    const startValue = 0
    const endValue = parseInt(value.toString().replace(/\D/g, ''))

    const animate = (currentTime) => {
      if (startTime === null) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
      
      const easedProgress = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      const currentCount = Math.floor(startValue + (endValue - startValue) * easedProgress)
      
      setCount(currentCount)
      
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, value, duration])

  const formatNumber = (num) => {
    if (num >= 1000000000) {
      return (num / 1000000000).toFixed(1) + 'B'
    }
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(0) + 'K'
    }
    return num.toLocaleString()
  }

  return (
    <span ref={counterRef}>
      {prefix}{formatNumber(count)}{suffix}
    </span>
  )
}

const StatCard = ({ icon, value, label, color = "#00f5ff", delay = 0, description }) => {
  return (
    <motion.div
      className="stat-card relative group"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, type: "spring", damping: 20 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.02 }}
    >
      <div 
        className="bg-gradient-to-br from-black/40 to-black/60 backdrop-blur-xl border-2 rounded-3xl p-8 text-center h-full relative overflow-hidden"
        style={{ borderColor: `${color}30` }}
      >
        {/* Effet de glow au hover */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-3xl"
          style={{ background: `radial-gradient(circle at center, ${color}, transparent 70%)` }}
        />

        {/* Icône */}
        <motion.div
          className="text-6xl mb-6 relative z-10"
          animate={{ 
            rotateY: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{
            rotateY: { duration: 10, repeat: Infinity, ease: "linear" },
            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <span style={{ filter: `drop-shadow(0 0 20px ${color})` }}>
            {icon}
          </span>
        </motion.div>

        {/* Valeur animée */}
        <motion.div
          className="text-4xl md:text-5xl font-cyber font-bold mb-4 relative z-10"
          style={{ 
            color: color,
            textShadow: `0 0 20px ${color}50`
          }}
        >
          <CounterAnimation value={value} duration={2.5} />
        </motion.div>

        {/* Label */}
        <div className="text-lg font-cyber text-gray-300 mb-3 relative z-10">
          {label}
        </div>

        {/* Description */}
        {description && (
          <p className="text-sm text-gray-400 leading-relaxed relative z-10">
            {description}
          </p>
        )}

        {/* Lignes de connexion décoratives */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
          <svg className="w-full h-full">
            <defs>
              <linearGradient id={`gradient-${label}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={color} stopOpacity="0.8" />
                <stop offset="100%" stopColor={color} stopOpacity="0.2" />
              </linearGradient>
            </defs>
            <path
              d="M0,0 Q50,30 100,0 Q150,30 200,0"
              stroke={`url(#gradient-${label})`}
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>
      </div>
    </motion.div>
  )
}

const StatsSection = ({
  title = "L'Humanité en Chiffres",
  subtitle = "Découvrez l'ampleur de notre diversité mondiale",
  stats = [],
  variant = "default", // "default", "cyber", "minimal"
  className = ""
}) => {
  const defaultStats = [
    {
      icon: "🌍",
      value: "8000000000",
      label: "Humains Connectés",
      color: "#00f5ff",
      description: "Une famille mondiale unie par la diversité"
    },
    {
      icon: "🗣️",
      value: "7000",
      label: "Langues Parlées",
      color: "#bf00ff",
      description: "Richesse linguistique préservée"
    },
    {
      icon: "🏳️",
      value: "195",
      label: "Pays Unis",
      color: "#ff0080",
      description: "Nations collaborant pour l'avenir"
    },
    {
      icon: "🎵",
      value: "50000",
      label: "Traditions Musicales",
      color: "#00ff80",
      description: "Mélodies qui unissent les cœurs"
    },
    {
      icon: "🍽️",
      value: "25000",
      label: "Recettes Traditionnelles",
      color: "#ffaa00",
      description: "Saveurs partagées du monde"
    },
    {
      icon: "🎨",
      value: "100000",
      label: "Formes d'Art",
      color: "#ff6b35",
      description: "Créativité sans frontières"
    }
  ]

  const displayStats = stats.length > 0 ? stats : defaultStats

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

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        type: "spring",
        damping: 20
      }
    }
  }

  return (
    <section className={`py-20 px-8 relative ${className}`}>
      {/* Fond décoratif */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-dark/30 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* En-tête */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={titleVariants}
            className={`
              text-4xl md:text-5xl lg:text-6xl font-cyber mb-6
              ${variant === "cyber" ? "neon-glow text-neon-blue" : "text-white"}
            `}
          >
            {title}
          </motion.h2>
          
          {subtitle && (
            <motion.p
              variants={titleVariants}
              className={`
                text-xl md:text-2xl max-w-3xl mx-auto
                ${variant === "cyber" ? "text-neon-purple" : "text-gray-300"}
              `}
            >
              {subtitle}
            </motion.p>
          )}
        </motion.div>

        {/* Grille des statistiques */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {displayStats.map((stat, index) => (
            <StatCard
              key={index}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              color={stat.color}
              delay={index * 0.1}
              description={stat.description}
            />
          ))}
        </motion.div>

        {/* Message inspirant */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="max-w-4xl mx-auto">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed italic">
              "Ces chiffres ne sont pas que des statistiques. Ils représentent la 
              richesse incroyable de notre humanité partagée, notre capacité unique 
              à créer, collaborer et célébrer nos différences."
            </p>
            
            <motion.div
              className="mt-8 flex justify-center"
              whileHover={{ scale: 1.1 }}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center">
                <span className="text-2xl">❤️</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .stat-card {
          perspective: 1000px;
        }
        
        .stat-card:nth-child(even) {
          transform: translateY(20px);
        }
        
        @media (max-width: 768px) {
          .stat-card:nth-child(even) {
            transform: none;
          }
        }
      `}</style>
    </section>
  )
}

export default StatsSection