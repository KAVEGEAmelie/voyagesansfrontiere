import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Head from 'next/head'

// Données culturelles
const culturalData = {
  langues: [
    {
      id: 1,
      title: "Français",
      subtitle: "Langue de l'amour",
      description: "Parlé par 300 millions de personnes",
      icon: "🇫🇷",
      sound: "Bonjour, comment allez-vous ?"
    },
    {
      id: 2,
      title: "Mandarin",
      subtitle: "Langue la plus parlée",
      description: "Plus d'un milliard de locuteurs",
      icon: "🇨🇳",
      sound: "你好，你好吗？"
    },
    {
      id: 3,
      title: "Arabic",
      subtitle: "Langue poétique",
      description: "420 millions de locuteurs",
      icon: "🇸🇦",
      sound: "السلام عليكم، كيف حالك؟"
    },
    {
      id: 4,
      title: "Español",
      subtitle: "Langue passionnée",
      description: "500 millions de locuteurs",
      icon: "🇪🇸",
      sound: "Hola, ¿cómo estás?"
    }
  ],
  musiques: [
    {
      id: 1,
      title: "Flamenco",
      subtitle: "Passion espagnole",
      description: "Danse et musique de l'âme",
      icon: "💃",
      genre: "Traditionnel"
    },
    {
      id: 2,
      title: "Reggae",
      subtitle: "Rythme jamaïcain",
      description: "Message de paix et d'amour",
      icon: "🎵",
      genre: "Moderne"
    },
    {
      id: 3,
      title: "Taiko",
      subtitle: "Tambours japonais",
      description: "Puissance et spiritualité",
      icon: "🥁",
      genre: "Traditionnel"
    },
    {
      id: 4,
      title: "Samba",
      subtitle: "Joie brésilienne",
      description: "Carnaval et célébration",
      icon: "🎭",
      genre: "Festif"
    }
  ],
  plats: [
    {
      id: 1,
      title: "Sushi",
      subtitle: "Art culinaire japonais",
      description: "Perfection et simplicité",
      icon: "🍣",
      origin: "Japon"
    },
    {
      id: 2,
      title: "Pizza",
      subtitle: "Convivialité italienne",
      description: "Partage et tradition",
      icon: "🍕",
      origin: "Italie"
    },
    {
      id: 3,
      title: "Tagine",
      subtitle: "Saveurs marocaines",
      description: "Épices et tradition",
      icon: "🥘",
      origin: "Maroc"
    },
    {
      id: 4,
      title: "Tacos",
      subtitle: "Street food mexicaine",
      description: "Couleurs et saveurs",
      icon: "🌮",
      origin: "Mexique"
    }
  ],
  monuments: [
    {
      id: 1,
      title: "Machu Picchu",
      subtitle: "Cité perdue des Incas",
      description: "Mystère des Andes",
      icon: "🏔️",
      location: "Pérou"
    },
    {
      id: 2,
      title: "Taj Mahal",
      subtitle: "Poème de marbre",
      description: "Monument à l'amour éternel",
      icon: "🕌",
      location: "Inde"
    },
    {
      id: 3,
      title: "Colisée",
      subtitle: "Grandeur romaine",
      description: "Témoin de l'Histoire",
      icon: "🏛️",
      location: "Italie"
    },
    {
      id: 4,
      title: "Angkor Wat",
      subtitle: "Temple khmer",
      description: "Spiritualité cambodgienne",
      icon: "🛕",
      location: "Cambodge"
    }
  ]
}

export default function Cultures() {
  const [activeCategory, setActiveCategory] = useState('langues')
  const [selectedItem, setSelectedItem] = useState(null)
  const [hoveredCard, setHoveredCard] = useState(null)

  const categories = [
    { key: 'langues', name: 'Langues', icon: '🗣️' },
    { key: 'musiques', name: 'Musiques', icon: '🎵' },
    { key: 'plats', name: 'Plats', icon: '🍽️' },
    { key: 'monuments', name: 'Monuments', icon: '🏛️' }
  ]

  const handleCardClick = (item) => {
    setSelectedItem(item)
  }

  const closeModal = () => {
    setSelectedItem(null)
  }

  return (
    <>
      <Head>
        <title>Cultures et Diversité - Voyage Sans Frontières</title>
      </Head>

      <div className="min-h-screen bg-black relative overflow-hidden">
        {/* Particules culturelles */}
        <div className="absolute inset-0">
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="culture-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${6 + Math.random() * 4}s`
              }}
            >
              {['🌍', '❤️', '🎨', '🎭', '🎪', '⭐'][Math.floor(Math.random() * 6)]}
            </div>
          ))}
        </div>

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
            <h1 className="text-3xl font-cyber neon-glow">Cultures & Diversité</h1>
            <div></div>
          </div>
        </motion.nav>

        {/* Titre principal */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-5xl font-cyber neon-glow mb-4">
            Célébrons la <span className="text-neon-purple">Diversité</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Découvrez les richesses culturelles qui font la beauté de notre monde
          </p>
        </motion.div>

        {/* Menu des catégories */}
        <motion.div 
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="category-menu">
            {categories.map((category) => (
              <motion.button
                key={category.key}
                className={`category-btn ${activeCategory === category.key ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="category-icon">{category.icon}</span>
                <span>{category.name}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Grille de cartes culturelles */}
        <div className="px-8 pb-12">
          <motion.div 
            className="culture-grid"
            key={activeCategory}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {culturalData[activeCategory].map((item, index) => (
              <motion.div
                key={item.id}
                className="culture-card"
                initial={{ opacity: 0, y: 50, rotateY: -30 }}
                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 5,
                  rotateX: 5,
                  z: 50
                }}
                onHoverStart={() => setHoveredCard(item.id)}
                onHoverEnd={() => setHoveredCard(null)}
                onClick={() => handleCardClick(item)}
              >
                <div className="card-inner">
                  <div className="card-glow"></div>
                  
                  <div className="card-header">
                    <div className="card-icon">{item.icon}</div>
                    <h3 className="card-title">{item.title}</h3>
                  </div>
                  
                  <div className="card-content">
                    <p className="card-subtitle">{item.subtitle}</p>
                    <p className="card-description">{item.description}</p>
                    
                    <div className="card-meta">
                      {item.sound && <span className="meta-badge">🎵 Audio</span>}
                      {item.genre && <span className="meta-badge">{item.genre}</span>}
                      {item.origin && <span className="meta-badge">📍 {item.origin}</span>}
                      {item.location && <span className="meta-badge">📍 {item.location}</span>}
                    </div>
                  </div>
                  
                  <div className="card-border"></div>
                </div>

                {/* Effet de parallaxe */}
                <div 
                  className="card-parallax"
                  style={{
                    transform: hoveredCard === item.id ? 
                      'translateZ(20px) translateX(-10px) translateY(-10px)' : 
                      'translateZ(0px)'
                  }}
                >
                  <div className="parallax-layer layer-1"></div>
                  <div className="parallax-layer layer-2"></div>
                  <div className="parallax-layer layer-3"></div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Modal détaillée */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div
              className="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
            >
              <motion.div
                className="culture-modal"
                initial={{ scale: 0, rotateY: -90, opacity: 0 }}
                animate={{ scale: 1, rotateY: 0, opacity: 1 }}
                exit={{ scale: 0, rotateY: 90, opacity: 0 }}
                transition={{ type: "spring", damping: 15, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="modal-header">
                  <div className="modal-icon">{selectedItem.icon}</div>
                  <div>
                    <h2 className="modal-title">{selectedItem.title}</h2>
                    <p className="modal-subtitle">{selectedItem.subtitle}</p>
                  </div>
                  <button onClick={closeModal} className="modal-close">✕</button>
                </div>

                <div className="modal-content">
                  <p className="modal-description">{selectedItem.description}</p>
                  
                  {selectedItem.sound && (
                    <div className="sound-section">
                      <h4>Écouter :</h4>
                      <div className="sound-display">{selectedItem.sound}</div>
                    </div>
                  )}

                  <div className="modal-stats">
                    <div className="stat">
                      <span className="stat-label">Catégorie</span>
                      <span className="stat-value">{categories.find(c => c.key === activeCategory)?.name}</span>
                    </div>
                    {(selectedItem.origin || selectedItem.location) && (
                      <div className="stat">
                        <span className="stat-label">Origine</span>
                        <span className="stat-value">{selectedItem.origin || selectedItem.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="modal-border-animation"></div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <style jsx>{`
          .culture-particle {
            position: absolute;
            font-size: 20px;
            animation: float-culture infinite ease-in-out;
            opacity: 0.7;
            z-index: 1;
          }

          @keyframes float-culture {
            0%, 100% { 
              transform: translateY(0px) rotate(0deg); 
              opacity: 0.3; 
            }
            25% { 
              transform: translateY(-20px) rotate(90deg); 
              opacity: 0.7; 
            }
            50% { 
              transform: translateY(-40px) rotate(180deg); 
              opacity: 1; 
            }
            75% { 
              transform: translateY(-20px) rotate(270deg); 
              opacity: 0.7; 
            }
          }

          .category-menu {
            display: flex;
            gap: 8px;
            background: rgba(0, 0, 0, 0.3);
            padding: 8px;
            border-radius: 50px;
            border: 2px solid rgba(0, 245, 255, 0.3);
            backdrop-filter: blur(10px);
          }

          .category-btn {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px 24px;
            background: transparent;
            border: 2px solid transparent;
            border-radius: 25px;
            color: #888;
            font-family: 'Orbitron', monospace;
            font-size: 16px;
            cursor: pointer;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
          }

          .category-btn:hover {
            color: #00f5ff;
            border-color: rgba(0, 245, 255, 0.5);
            background: rgba(0, 245, 255, 0.1);
            text-shadow: 0 0 10px #00f5ff;
          }

          .category-btn.active {
            color: #00f5ff;
            border-color: #00f5ff;
            background: rgba(0, 245, 255, 0.2);
            text-shadow: 0 0 15px #00f5ff;
            box-shadow: 0 0 20px rgba(0, 245, 255, 0.3);
          }

          .category-icon {
            font-size: 20px;
          }

          .culture-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 30px;
            max-width: 1400px;
            margin: 0 auto;
            perspective: 1000px;
          }

          .culture-card {
            position: relative;
            height: 280px;
            cursor: pointer;
            transform-style: preserve-3d;
          }

          .card-inner {
            width: 100%;
            height: 100%;
            position: relative;
            background: linear-gradient(135deg, 
              rgba(0, 245, 255, 0.1), 
              rgba(191, 0, 255, 0.1));
            border-radius: 20px;
            border: 2px solid rgba(0, 245, 255, 0.3);
            backdrop-filter: blur(20px);
            padding: 25px;
            overflow: hidden;
            transition: all 0.4s ease;
          }

          .card-glow {
            position: absolute;
            inset: -2px;
            background: linear-gradient(45deg, #00f5ff, #bf00ff, #ff0080, #00f5ff);
            border-radius: 20px;
            opacity: 0;
            transition: opacity 0.4s ease;
            z-index: -1;
          }

          .culture-card:hover .card-glow {
            opacity: 0.3;
            animation: rotate-glow 3s linear infinite;
          }

          @keyframes rotate-glow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          .card-header {
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 20px;
          }

          .card-icon {
            font-size: 40px;
            filter: drop-shadow(0 0 10px rgba(0, 245, 255, 0.5));
          }

          .card-title {
            font-family: 'Orbitron', monospace;
            font-size: 24px;
            color: #00f5ff;
            text-shadow: 0 0 10px #00f5ff;
            margin: 0;
          }

          .card-content {
            flex: 1;
          }

          .card-subtitle {
            color: #bf00ff;
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 10px;
            text-shadow: 0 0 8px #bf00ff;
          }

          .card-description {
            color: #ccc;
            font-size: 16px;
            line-height: 1.5;
            margin-bottom: 20px;
          }

          .card-meta {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }

          .meta-badge {
            background: rgba(255, 0, 128, 0.2);
            color: #ff0080;
            padding: 4px 12px;
            border-radius: 15px;
            font-size: 12px;
            border: 1px solid rgba(255, 0, 128, 0.3);
            text-shadow: 0 0 5px #ff0080;
          }

          .card-parallax {
            position: absolute;
            inset: 0;
            pointer-events: none;
            transition: transform 0.3s ease;
          }

          .parallax-layer {
            position: absolute;
            border-radius: 20px;
            opacity: 0.1;
          }

          .layer-1 {
            inset: 5px;
            background: linear-gradient(45deg, #00f5ff, transparent);
            animation: layer-float-1 4s ease-in-out infinite;
          }

          .layer-2 {
            inset: 10px;
            background: linear-gradient(135deg, #bf00ff, transparent);
            animation: layer-float-2 3s ease-in-out infinite reverse;
          }

          .layer-3 {
            inset: 15px;
            background: linear-gradient(225deg, #ff0080, transparent);
            animation: layer-float-3 5s ease-in-out infinite;
          }

          @keyframes layer-float-1 {
            0%, 100% { transform: translateX(0) translateY(0); }
            50% { transform: translateX(10px) translateY(-5px); }
          }

          @keyframes layer-float-2 {
            0%, 100% { transform: translateX(0) translateY(0); }
            50% { transform: translateX(-8px) translateY(8px); }
          }

          @keyframes layer-float-3 {
            0%, 100% { transform: translateX(0) translateY(0); }
            50% { transform: translateX(5px) translateY(-10px); }
          }

          .modal-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            backdrop-filter: blur(10px);
            padding: 20px;
          }

          .culture-modal {
            background: linear-gradient(135deg, 
              rgba(0, 245, 255, 0.15), 
              rgba(191, 0, 255, 0.15));
            border-radius: 25px;
            max-width: 600px;
            width: 100%;
            position: relative;
            backdrop-filter: blur(30px);
            border: 2px solid rgba(0, 245, 255, 0.3);
            overflow: hidden;
          }

          .modal-border-animation {
            position: absolute;
            inset: -3px;
            background: linear-gradient(45deg, #00f5ff, #bf00ff, #ff0080, #00f5ff);
            border-radius: 25px;
            z-index: -1;
            animation: rotate-border 4s linear infinite;
            background-size: 400% 400%;
          }

          .modal-border-animation::before {
            content: '';
            position: absolute;
            inset: 3px;
            background: rgba(0, 0, 0, 0.95);
            border-radius: 22px;
          }

          @keyframes rotate-border {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }

          .modal-header {
            display: flex;
            align-items: center;
            gap: 20px;
            padding: 30px 30px 20px;
            border-bottom: 1px solid rgba(0, 245, 255, 0.2);
          }

          .modal-icon {
            font-size: 60px;
            filter: drop-shadow(0 0 15px rgba(0, 245, 255, 0.7));
          }

          .modal-title {
            font-family: 'Orbitron', monospace;
            font-size: 32px;
            color: #00f5ff;
            text-shadow: 0 0 15px #00f5ff;
            margin: 0;
          }

          .modal-subtitle {
            color: #bf00ff;
            font-size: 18px;
            margin: 5px 0 0;
            text-shadow: 0 0 10px #bf00ff;
          }

          .modal-close {
            background: none;
            border: none;
            color: #ff0080;
            font-size: 30px;
            cursor: pointer;
            padding: 10px;
            border-radius: 50%;
            transition: all 0.3s ease;
            margin-left: auto;
          }

          .modal-close:hover {
            background: rgba(255, 0, 128, 0.2);
            text-shadow: 0 0 15px #ff0080;
            transform: rotate(90deg);
          }

          .modal-content {
            padding: 30px;
          }

          .modal-description {
            font-size: 18px;
            color: #ccc;
            line-height: 1.6;
            margin-bottom: 30px;
          }

          .sound-section {
            background: rgba(0, 245, 255, 0.1);
            padding: 20px;
            border-radius: 15px;
            border: 1px solid rgba(0, 245, 255, 0.3);
            margin-bottom: 30px;
          }

          .sound-section h4 {
            color: #00f5ff;
            margin-bottom: 15px;
            font-family: 'Orbitron', monospace;
            text-shadow: 0 0 10px #00f5ff;
          }

          .sound-display {
            color: #fff;
            font-size: 20px;
            font-style: italic;
            text-align: center;
            padding: 15px;
            background: rgba(0, 0, 0, 0.3);
            border-radius: 10px;
            animation: text-glow 2s ease-in-out infinite alternate;
          }

          @keyframes text-glow {
            from { text-shadow: 0 0 5px #00f5ff; }
            to { text-shadow: 0 0 20px #00f5ff, 0 0 30px #00f5ff; }
          }

          .modal-stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
          }

          .stat {
            background: rgba(191, 0, 255, 0.1);
            padding: 15px;
            border-radius: 10px;
            border: 1px solid rgba(191, 0, 255, 0.3);
          }

          .stat-label {
            display: block;
            color: #bf00ff;
            font-size: 14px;
            font-weight: 600;
            margin-bottom: 5px;
            text-shadow: 0 0 8px #bf00ff;
          }

          .stat-value {
            color: #fff;
            font-size: 16px;
            font-family: 'Orbitron', monospace;
          }

          @media (max-width: 768px) {
            .culture-grid {
              grid-template-columns: 1fr;
              gap: 20px;
              padding: 0 15px;
            }

            .culture-card {
              height: 250px;
            }

            .category-menu {
              flex-wrap: wrap;
              justify-content: center;
            }

            .modal-header {
              flex-direction: column;
              text-align: center;
            }

            .modal-close {
              position: absolute;
              top: 15px;
              right: 15px;
            }
          }
        `}</style>
      </div>
    </>
  )
}