import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Head from 'next/head'

// Timeline des événements historiques et futurs
const timelineEvents = [
  {
    id: 1,
    year: "1450",
    period: "passé",
    title: "Invention de l'imprimerie",
    description: "Gutenberg révolutionne la diffusion du savoir",
    impact: "Première mondialisation de l'information",
    icon: "📖",
    color: "#666"
  },
  {
    id: 2,
    year: "1969",
    period: "passé",
    title: "Premier homme sur la Lune",
    description: "L'humanité dépasse les frontières terrestres",
    impact: "Vision globale de notre planète",
    icon: "🌙",
    color: "#888"
  },
  {
    id: 3,
    year: "1989",
    period: "passé",
    title: "Création du Web",
    description: "Tim Berners-Lee connecte le monde",
    impact: "Révolution de la communication mondiale",
    icon: "🌐",
    color: "#aaa"
  },
  {
    id: 4,
    year: "2025",
    period: "présent",
    title: "Ère de l'IA Générative",
    description: "L'intelligence artificielle transforme notre société",
    impact: "Nouvelle révolution de la créativité",
    icon: "🤖",
    color: "#00f5ff"
  },
  {
    id: 5,
    year: "2030",
    period: "futur",
    title: "Traduction universelle",
    description: "Barrière linguistique complètement éliminée",
    impact: "Communication instantanée entre tous les peuples",
    icon: "🗣️",
    color: "#bf00ff"
  },
  {
    id: 6,
    year: "2040",
    period: "futur",
    title: "Réalité virtuelle partagée",
    description: "Espaces virtuels communs transcendant l'espace",
    impact: "Nouvelle forme de proximité humaine",
    icon: "🥽",
    color: "#ff0080"
  },
  {
    id: 7,
    year: "2050",
    period: "futur",
    title: "Conscience collective digitale",
    description: "Réseau mondial de coopération humaine",
    impact: "Prise de décision collaborative planetaire",
    icon: "🧠",
    color: "#ffaa00"
  }
]

// Visions du futur
const futureVisions = [
  {
    id: 1,
    title: "Éducation Universelle",
    description: "Chaque enfant sur Terre aura accès à une éducation de qualité, peu importe sa localisation.",
    icon: "🎓",
    progress: 75,
    color: "#00f5ff"
  },
  {
    id: 2,
    title: "Énergie Propre Globale",
    description: "100% d'énergie renouvelable partagée entre toutes les nations.",
    icon: "⚡",
    progress: 60,
    color: "#00ff80"
  },
  {
    id: 3,
    title: "Médecine Collaborative",
    description: "Réseau mondial de recherche médicale pour éradiquer les maladies.",
    icon: "🏥",
    progress: 45,
    color: "#ff0080"
  },
  {
    id: 4,
    title: "Préservation Culturelle",
    description: "Archive digitale complète de toutes les cultures humaines.",
    icon: "🏛️",
    progress: 30,
    color: "#bf00ff"
  }
]

export default function Futur() {
  const [selectedEvent, setSelectedEvent] = useState(4) // Présent par défaut
  const [hoveredVision, setHoveredVision] = useState(null)
  const [earthRotation, setEarthRotation] = useState(0)
  const canvasRef = useRef(null)

  // Animation de rotation de la Terre
  useEffect(() => {
    const interval = setInterval(() => {
      setEarthRotation(prev => (prev + 0.5) % 360)
    }, 100)
    return () => clearInterval(interval)
  }, [])

  // Animation des connexions sur canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Points de connexion
    const points = []
    for (let i = 0; i < 50; i++) {
      points.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        connections: []
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Mettre à jour et dessiner les points
      points.forEach((point, i) => {
        point.x += point.vx
        point.y += point.vy
        
        // Rebond sur les bords
        if (point.x < 0 || point.x > canvas.width) point.vx *= -1
        if (point.y < 0 || point.y > canvas.height) point.vy *= -1
        
        // Trouver les connexions
        point.connections = []
        for (let j = i + 1; j < points.length; j++) {
          const other = points[j]
          const distance = Math.sqrt(
            Math.pow(point.x - other.x, 2) + Math.pow(point.y - other.y, 2)
          )
          if (distance < 150) {
            point.connections.push(other)
          }
        }
        
        // Dessiner les connexions
        point.connections.forEach(connected => {
          const distance = Math.sqrt(
            Math.pow(point.x - connected.x, 2) + Math.pow(point.y - connected.y, 2)
          )
          const opacity = 1 - distance / 150
          
          ctx.beginPath()
          ctx.moveTo(point.x, point.y)
          ctx.lineTo(connected.x, connected.y)
          ctx.strokeStyle = `rgba(0, 245, 255, ${opacity * 0.3})`
          ctx.lineWidth = 1
          ctx.stroke()
        })
        
        // Dessiner le point
        ctx.beginPath()
        ctx.arc(point.x, point.y, 2, 0, 2 * Math.PI)
        ctx.fillStyle = '#00f5ff'
        ctx.fill()
        ctx.shadowColor = '#00f5ff'
        ctx.shadowBlur = 10
        ctx.fill()
        ctx.shadowBlur = 0
      })
      
      requestAnimationFrame(animate)
    }
    
    animate()
    
    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <>
      <Head>
        <title>Futur & Vision - Voyage Sans Frontières</title>
      </Head>

      <div className="min-h-screen bg-black relative overflow-hidden">
        {/* Animation de fond - réseau de connexions */}
        <canvas 
          ref={canvasRef}
          className="absolute inset-0 pointer-events-none z-0"
          style={{ opacity: 0.6 }}
        />

        {/* Navigation */}
        <motion.nav 
          className="relative z-50 p-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-between items-center">
            <Link href="/">
              <div className="text-neon-blue font-cyber text-xl neon-glow cursor-pointer">
                ← Retour
              </div>
            </Link>
            <h1 className="text-3xl font-cyber neon-glow">Futur & Vision</h1>
            <div></div>
          </div>
        </motion.nav>

        {/* Section Hero */}
        <motion.div 
          className="text-center py-20"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-6xl font-cyber neon-glow mb-8">
            L'Avenir <span className="text-neon-purple">Sans</span> Frontières
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Imaginez un monde où les barrières n'existent plus, où l'humanité 
            coopère comme une seule famille planétaire pour construire un futur radieux.
          </p>
        </motion.div>

        {/* Timeline interactive */}
        <motion.div 
          className="timeline-section mb-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <h3 className="text-4xl font-cyber text-center neon-glow mb-16">
            Voyage dans le <span className="text-neon-pink">Temps</span>
          </h3>
          
          <div className="timeline-container">
            <div className="timeline-line"></div>
            
            {timelineEvents.map((event, index) => (
              <motion.div
                key={event.id}
                className={`timeline-event ${selectedEvent === event.id ? 'active' : ''}`}
                style={{ '--event-color': event.color }}
                onClick={() => setSelectedEvent(event.id)}
                whileHover={{ scale: 1.1, y: -10 }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="event-dot">
                  <span className="event-icon">{event.icon}</span>
                </div>
                <div className="event-content">
                  <div className="event-year">{event.year}</div>
                  <div className="event-title">{event.title}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Détail de l'événement sélectionné */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedEvent}
              className="event-detail"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
            >
              {timelineEvents
                .filter(event => event.id === selectedEvent)
                .map(event => (
                  <div key={event.id} className="detail-card">
                    <div className="detail-header">
                      <span className="detail-icon">{event.icon}</span>
                      <div>
                        <h4 className="detail-title">{event.title}</h4>
                        <p className="detail-year">{event.year} - {event.period.toUpperCase()}</p>
                      </div>
                    </div>
                    <p className="detail-description">{event.description}</p>
                    <div className="detail-impact">
                      <strong>Impact :</strong> {event.impact}
                    </div>
                  </div>
                ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Section Terre du futur */}
        <motion.div 
          className="earth-section mb-20"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <div className="earth-container">
            <div 
              className="earth-globe"
              style={{ transform: `rotateY(${earthRotation}deg)` }}
            >
              <div className="earth-surface"></div>
              <div className="earth-atmosphere"></div>
              
              {/* Points de connexion sur la Terre */}
              <div className="connection-points">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="connection-point"
                    style={{
                      transform: `rotateY(${i * 30}deg) rotateX(${(i % 3 - 1) * 30}deg) translateZ(150px)`,
                      animationDelay: `${i * 0.2}s`
                    }}
                  />
                ))}
              </div>
            </div>
            
            <div className="earth-info">
              <h3 className="text-3xl font-cyber neon-glow mb-6">
                Notre <span className="text-neon-green">Planète</span> Connectée
              </h3>
              <p className="text-lg text-gray-300 leading-relaxed">
                En 2050, chaque point sur Terre sera connecté par des réseaux 
                de coopération, d'entraide et de partage des connaissances. 
                L'humanité aura transcendé ses divisions pour embrasser 
                sa destinée commune.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Visions du futur */}
        <motion.div 
          className="visions-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <h3 className="text-4xl font-cyber text-center neon-glow mb-16">
            Nos <span className="text-neon-orange">Rêves</span> Deviendront Réalité
          </h3>
          
          <div className="visions-grid">
            {futureVisions.map((vision, index) => (
              <motion.div
                key={vision.id}
                className="vision-card"
                onHoverStart={() => setHoveredVision(vision.id)}
                onHoverEnd={() => setHoveredVision(null)}
                whileHover={{ y: -10, scale: 1.03 }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8 + index * 0.2 }}
              >
                <div className="vision-icon" style={{ color: vision.color }}>
                  {vision.icon}
                </div>
                
                <h4 className="vision-title">{vision.title}</h4>
                <p className="vision-description">{vision.description}</p>
                
                <div className="progress-section">
                  <div className="progress-label">
                    Progrès actuel: <span>{vision.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      style={{ backgroundColor: vision.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${vision.progress}%` }}
                      transition={{ duration: 2, delay: 2 + index * 0.3 }}
                    />
                  </div>
                </div>

                <div 
                  className="vision-glow"
                  style={{ 
                    boxShadow: hoveredVision === vision.id ? 
                      `0 0 40px ${vision.color}40` : 'none'
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Message d'espoir final */}
        <motion.div 
          className="final-message"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3 }}
        >
          <div className="message-container">
            <h2 className="text-5xl font-cyber text-center neon-glow mb-8">
              L'Avenir Commence <span className="text-neon-blue">Aujourd'hui</span>
            </h2>
            <p className="text-xl text-center text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12">
              Chaque geste de solidarité, chaque pont culturel construit, 
              chaque barrière mentale dépassée nous rapproche de ce futur 
              radieux. Nous ne sommes pas seulement des rêveurs, 
              nous sommes les architectes de demain.
            </p>
            
            <motion.div 
              className="cta-section"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/">
                <button className="future-cta-btn">
                  <span>Rejoignez le Mouvement</span>
                  <div className="btn-glow"></div>
                </button>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        <style jsx>{`
          .timeline-section {
            padding: 0 2rem;
            max-width: 1200px;
            margin: 0 auto;
          }

          .timeline-container {
            position: relative;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin: 0 auto 60px;
            max-width: 1000px;
          }

          .timeline-line {
            position: absolute;
            top: 50%;
            left: 5%;
            right: 5%;
            height: 2px;
            background: linear-gradient(90deg, 
              #666, #888, #aaa, #00f5ff, #bf00ff, #ff0080, #ffaa00);
            transform: translateY(-50%);
            z-index: 1;
          }

          .timeline-event {
            position: relative;
            z-index: 2;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .event-dot {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: var(--event-color);
            border: 3px solid rgba(255, 255, 255, 0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 0 20px var(--event-color);
            transition: all 0.3s ease;
            margin-bottom: 15px;
          }

          .timeline-event:hover .event-dot,
          .timeline-event.active .event-dot {
            transform: scale(1.2);
            box-shadow: 0 0 30px var(--event-color);
            border-color: rgba(255, 255, 255, 0.6);
          }

          .event-icon {
            font-size: 24px;
            filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.8));
          }

          .event-content {
            text-align: center;
            color: #fff;
          }

          .event-year {
            font-family: 'Orbitron', monospace;
            font-size: 14px;
            color: var(--event-color);
            text-shadow: 0 0 8px var(--event-color);
            margin-bottom: 5px;
          }

          .event-title {
            font-size: 12px;
            max-width: 100px;
            line-height: 1.3;
          }

          .event-detail {
            max-width: 800px;
            margin: 0 auto;
          }

          .detail-card {
            background: linear-gradient(135deg,
              rgba(0, 245, 255, 0.1),
              rgba(191, 0, 255, 0.1));
            border: 2px solid rgba(0, 245, 255, 0.3);
            border-radius: 20px;
            padding: 30px;
            backdrop-filter: blur(20px);
            box-shadow: 0 0 30px rgba(0, 245, 255, 0.2);
          }

          .detail-header {
            display: flex;
            align-items: center;
            gap: 20px;
            margin-bottom: 20px;
          }

          .detail-icon {
            font-size: 48px;
            filter: drop-shadow(0 0 15px rgba(0, 245, 255, 0.8));
          }

          .detail-title {
            font-family: 'Orbitron', monospace;
            font-size: 28px;
            color: #00f5ff;
            text-shadow: 0 0 15px #00f5ff;
            margin: 0;
          }

          .detail-year {
            color: #bf00ff;
            font-size: 16px;
            margin: 5px 0 0;
            text-shadow: 0 0 10px #bf00ff;
          }

          .detail-description {
            font-size: 18px;
            color: #fff;
            line-height: 1.6;
            margin-bottom: 20px;
          }

          .detail-impact {
            color: #ff0080;
            font-size: 16px;
            padding: 15px;
            background: rgba(255, 0, 128, 0.1);
            border-radius: 10px;
            border: 1px solid rgba(255, 0, 128, 0.3);
            text-shadow: 0 0 8px #ff0080;
          }

          .earth-section {
            padding: 80px 2rem;
            display: flex;
            justify-content: center;
          }

          .earth-container {
            display: flex;
            align-items: center;
            gap: 80px;
            max-width: 1200px;
          }

          .earth-globe {
            position: relative;
            width: 300px;
            height: 300px;
            transform-style: preserve-3d;
            animation: earth-float 6s ease-in-out infinite;
          }

          @keyframes earth-float {
            0%, 100% { transform: translateY(0px) rotateY(0deg); }
            50% { transform: translateY(-20px) rotateY(180deg); }
          }

          .earth-surface {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            background: radial-gradient(circle at 30% 30%,
              #4A90E2, #2E5BBA, #1E3A5F);
            border: 2px solid rgba(0, 245, 255, 0.5);
            box-shadow: 
              0 0 40px rgba(0, 245, 255, 0.3),
              inset 0 0 40px rgba(0, 245, 255, 0.1);
            position: relative;
          }

          .earth-surface::before {
            content: '';
            position: absolute;
            top: 20%;
            left: 40%;
            width: 20%;
            height: 15%;
            background: #2ECC71;
            border-radius: 50%;
            opacity: 0.7;
          }

          .earth-surface::after {
            content: '';
            position: absolute;
            bottom: 30%;
            right: 20%;
            width: 25%;
            height: 20%;
            background: #27AE60;
            border-radius: 40%;
            opacity: 0.6;
          }

          .earth-atmosphere {
            position: absolute;
            inset: -20px;
            border-radius: 50%;
            background: radial-gradient(circle, 
              transparent 60%, 
              rgba(135, 206, 250, 0.2) 80%,
              rgba(135, 206, 250, 0.4) 100%);
            animation: atmosphere-pulse 4s ease-in-out infinite;
          }

          @keyframes atmosphere-pulse {
            0%, 100% { opacity: 0.6; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.05); }
          }

          .connection-points {
            position: absolute;
            inset: 0;
          }

          .connection-point {
            position: absolute;
            width: 8px;
            height: 8px;
            background: #00f5ff;
            border-radius: 50%;
            box-shadow: 0 0 15px #00f5ff;
            animation: point-pulse 2s ease-in-out infinite;
          }

          @keyframes point-pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.5); opacity: 0.7; }
          }

          .earth-info {
            flex: 1;
            max-width: 500px;
          }

          .visions-section {
            padding: 0 2rem 100px;
            max-width: 1400px;
            margin: 0 auto;
          }

          .visions-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
          }

          .vision-card {
            background: rgba(255, 255, 255, 0.02);
            border: 2px solid rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            padding: 30px;
            text-align: center;
            position: relative;
            overflow: hidden;
            cursor: pointer;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
          }

          .vision-card:hover {
            border-color: rgba(255, 255, 255, 0.3);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          }

          .vision-icon {
            font-size: 60px;
            margin-bottom: 20px;
            filter: drop-shadow(0 0 15px currentColor);
          }

          .vision-title {
            font-family: 'Orbitron', monospace;
            font-size: 24px;
            color: #fff;
            margin-bottom: 15px;
            text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
          }

          .vision-description {
            color: #ccc;
            line-height: 1.6;
            margin-bottom: 25px;
          }

          .progress-section {
            margin-bottom: 20px;
          }

          .progress-label {
            display: flex;
            justify-content: space-between;
            font-family: 'Orbitron', monospace;
            font-size: 14px;
            color: #888;
            margin-bottom: 10px;
          }

          .progress-bar {
            height: 8px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 4px;
            overflow: hidden;
          }

          .progress-fill {
            height: 100%;
            border-radius: 4px;
            box-shadow: 0 0 10px currentColor;
            transition: width 0.3s ease;
          }

          .vision-glow {
            position: absolute;
            inset: -2px;
            border-radius: 20px;
            transition: box-shadow 0.3s ease;
            z-index: -1;
          }

          .final-message {
            padding: 100px 2rem;
            background: linear-gradient(135deg,
              rgba(0, 0, 0, 0.8),
              rgba(0, 245, 255, 0.1),
              rgba(191, 0, 255, 0.1));
          }

          .message-container {
            max-width: 1000px;
            margin: 0 auto;
            text-align: center;
          }

          .cta-section {
            display: inline-block;
          }

          .future-cta-btn {
            background: linear-gradient(45deg, #00f5ff, #bf00ff, #ff0080);
            background-size: 300% 300%;
            border: none;
            padding: 20px 40px;
            border-radius: 50px;
            font-family: 'Orbitron', monospace;
            font-size: 20px;
            color: white;
            cursor: pointer;
            position: relative;
            overflow: hidden;
            transition: all 0.3s ease;
            box-shadow: 0 0 30px rgba(0, 245, 255, 0.3);
            animation: gradient-shift 3s ease-in-out infinite;
          }

          @keyframes gradient-shift {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }

          .future-cta-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 0 50px rgba(0, 245, 255, 0.5);
            text-shadow: 0 0 15px white;
          }

          .btn-glow {
            position: absolute;
            inset: -2px;
            background: linear-gradient(45deg, #00f5ff, #bf00ff, #ff0080);
            border-radius: 50px;
            z-index: -1;
            opacity: 0;
            transition: opacity 0.3s ease;
          }

          .future-cta-btn:hover .btn-glow {
            opacity: 0.3;
          }

          @media (max-width: 1024px) {
            .timeline-container {
              flex-direction: column;
              gap: 40px;
            }

            .timeline-line {
              top: 0;
              left: 50%;
              right: auto;
              bottom: 0;
              width: 2px;
              height: auto;
              background: linear-gradient(180deg, 
                #666, #888, #aaa, #00f5ff, #bf00ff, #ff0080, #ffaa00);
              transform: translateX(-50%);
            }

            .earth-container {
              flex-direction: column;
              gap: 40px;
              text-align: center;
            }

            .earth-globe {
              width: 250px;
              height: 250px;
            }

            .visions-grid {
              grid-template-columns: 1fr;
            }

            .timeline-event {
              background: rgba(0, 0, 0, 0.8);
              padding: 20px;
              border-radius: 15px;
              border: 1px solid rgba(255, 255, 255, 0.1);
            }
          }
        `}</style>
      </div>
    </>
  )
}