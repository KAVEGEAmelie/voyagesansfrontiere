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

      <div className="min-h-screen relative overflow-hidden">
        {/* Arrière-plan dégradé animé */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-blue/5 to-transparent animate-pulse"></div>
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-neon-purple/5 to-transparent animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>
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
            className="culture-timeline"
            key={activeCategory}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {culturalData[activeCategory].map((item, index) => (
              <motion.div
                key={item.id}
                className="timeline-item"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ x: 10 }}
                onClick={() => handleCardClick(item)}
              >
                <div className="timeline-connector">
                  <div className="timeline-dot"></div>
                  <div className="timeline-line"></div>
                </div>
                
                <div className="timeline-content">
                  <div className="timeline-header">
                    <div className="timeline-icon">{item.icon}</div>
                    <div className="timeline-info">
                      <h3 className="timeline-title">{item.title}</h3>
                      <span className="timeline-subtitle">{item.subtitle}</span>
                    </div>
                    <div className="timeline-arrow">→</div>
                  </div>
                  
                  <p className="timeline-description">{item.description}</p>
                  
                  <div className="timeline-meta">
                    {item.sound && <span className="timeline-tag">🎵 Audio</span>}
                    {item.genre && <span className="timeline-tag">{item.genre}</span>}
                    {item.origin && <span className="timeline-tag">📍 {item.origin}</span>}
                    {item.location && <span className="timeline-tag">📍 {item.location}</span>}
                  </div>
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
          /* Timeline Layout */
          .culture-timeline {
            max-width: 800px;
            margin: 0 auto;
            position: relative;
            padding: 20px 0;
          }

          .timeline-item {
            display: flex;
            align-items: flex-start;
            margin-bottom: 40px;
            position: relative;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .timeline-item:hover {
            transform: translateX(10px);
          }

          .timeline-connector {
            position: relative;
            margin-right: 30px;
            flex-shrink: 0;
          }

          .timeline-dot {
            width: 16px;
            height: 16px;
            background: linear-gradient(135deg, #00f5ff, #bf00ff);
            border-radius: 50%;
            position: relative;
            z-index: 2;
            box-shadow: 0 0 20px rgba(0, 245, 255, 0.6);
          }

          .timeline-line {
            position: absolute;
            left: 50%;
            top: 16px;
            width: 2px;
            height: 60px;
            background: linear-gradient(180deg, #00f5ff 0%, rgba(0, 245, 255, 0.3) 100%);
            transform: translateX(-50%);
          }

          .timeline-item:last-child .timeline-line {
            display: none;
          }

          .timeline-content {
            flex: 1;
            background: rgba(15, 15, 30, 0.9);
            border: 1px solid rgba(0, 245, 255, 0.3);
            border-radius: 15px;
            padding: 25px;
            position: relative;
            transition: all 0.3s ease;
          }

          .timeline-content:hover {
            border-color: rgba(0, 245, 255, 0.6);
            box-shadow: 0 8px 32px rgba(0, 245, 255, 0.2);
          }

          .timeline-content::before {
            content: '';
            position: absolute;
            left: -10px;
            top: 20px;
            width: 0;
            height: 0;
            border-top: 10px solid transparent;
            border-bottom: 10px solid transparent;
            border-right: 10px solid rgba(15, 15, 30, 0.9);
          }

          .timeline-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 15px;
          }

          .timeline-icon {
            font-size: 28px;
            margin-right: 15px;
            filter: drop-shadow(0 0 10px currentColor);
          }

          .timeline-info {
            flex: 1;
          }

          .timeline-title {
            font-family: 'Orbitron', monospace;
            font-size: 22px;
            color: #00f5ff;
            margin: 0 0 5px 0;
            font-weight: 600;
          }

          .timeline-subtitle {
            color: #bf00ff;
            font-size: 14px;
            font-weight: 500;
          }

          .timeline-arrow {
            font-size: 24px;
            color: #00f5ff;
            opacity: 0;
            transition: all 0.3s ease;
            transform: translateX(-10px);
          }

          .timeline-item:hover .timeline-arrow {
            opacity: 1;
            transform: translateX(0);
          }

          .timeline-description {
            color: #e0e0e0;
            font-size: 15px;
            line-height: 1.6;
            margin-bottom: 15px;
          }

          .timeline-meta {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
          }

          .timeline-tag {
            background: rgba(0, 245, 255, 0.1);
            color: #00f5ff;
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 12px;
            border: 1px solid rgba(0, 245, 255, 0.3);
            transition: all 0.2s ease;
          }

          .timeline-tag:hover {
            background: rgba(0, 245, 255, 0.2);
            border-color: rgba(0, 245, 255, 0.5);
          }

          /* Responsive Timeline */
          @media (max-width: 768px) {
            .culture-timeline {
              padding: 10px 0;
              max-width: 100%;
            }

            .timeline-connector {
              margin-right: 20px;
            }

            .timeline-content {
              padding: 20px;
            }

            .timeline-content::before {
              left: -8px;
              border-right-width: 8px;
            }

            .timeline-title {
              font-size: 18px;
            }

            .timeline-description {
              font-size: 14px;
            }

            .timeline-icon {
              font-size: 24px;
              margin-right: 10px;
            }
          }
          .culture-particle {
            position: absolute;
            font-size: 24px;
            animation: float-culture infinite ease-in-out;
            opacity: 0.7;
            z-index: 1;
            pointer-events: none;
            background: radial-gradient(circle, 
              rgba(0, 245, 255, 0.2), 
              rgba(191, 0, 255, 0.1), 
              transparent);
            border-radius: 50%;
            padding: 8px;
            backdrop-filter: blur(2px);
          }

          @keyframes float-culture {
            0%, 100% { 
              transform: translateY(0px) rotate(0deg) scale(1); 
              opacity: 0.3; 
              filter: drop-shadow(0 0 5px currentColor);
            }
            25% { 
              transform: translateY(-30px) rotate(90deg) scale(1.1); 
              opacity: 0.8; 
              filter: drop-shadow(0 0 15px currentColor);
            }
            50% { 
              transform: translateY(-60px) rotate(180deg) scale(1.2); 
              opacity: 1; 
              filter: drop-shadow(0 0 25px currentColor);
            }
            75% { 
              transform: translateY(-30px) rotate(270deg) scale(1.1); 
              opacity: 0.8; 
              filter: drop-shadow(0 0 15px currentColor);
            }
          }

          .category-menu {
            display: flex;
            gap: 12px;
            background: linear-gradient(45deg, 
              rgba(0, 0, 0, 0.5), 
              rgba(0, 245, 255, 0.1), 
              rgba(191, 0, 255, 0.1));
            padding: 12px;
            border-radius: 50px;
            border: 2px solid rgba(0, 245, 255, 0.4);
            backdrop-filter: blur(20px);
            box-shadow: 
              0 0 30px rgba(0, 245, 255, 0.2),
              inset 0 0 20px rgba(0, 245, 255, 0.05);
            position: relative;
            overflow: hidden;
          }

          .category-menu::before {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(45deg, #00f5ff, transparent, #bf00ff, transparent);
            opacity: 0.1;
            animation: menu-glow 4s ease-in-out infinite;
          }

          @keyframes menu-glow {
            0%, 100% { opacity: 0.1; transform: translateX(-100%); }
            50% { opacity: 0.3; transform: translateX(100%); }
          }

          .category-btn {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 14px 28px;
            background: rgba(0, 0, 0, 0.4);
            border: 2px solid rgba(0, 245, 255, 0.3);
            border-radius: 30px;
            color: #ccc;
            font-family: 'Orbitron', monospace;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.4s ease;
            position: relative;
            overflow: hidden;
            z-index: 1;
          }

          .category-btn::before {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(45deg, 
              rgba(0, 245, 255, 0.1), 
              rgba(191, 0, 255, 0.1));
            opacity: 0;
            transition: all 0.4s ease;
            z-index: -1;
          }

          .category-btn:hover {
            color: #00f5ff;
            border-color: rgba(0, 245, 255, 0.8);
            text-shadow: 
              0 0 10px #00f5ff,
              0 0 20px #00f5ff,
              0 0 30px #00f5ff;
            box-shadow: 
              0 0 20px rgba(0, 245, 255, 0.4),
              inset 0 0 20px rgba(0, 245, 255, 0.1);
            transform: translateY(-2px);
          }

          .category-btn:hover::before {
            opacity: 1;
          }

          .category-btn.active {
            color: #00f5ff;
            border-color: #00f5ff;
            background: linear-gradient(45deg, 
              rgba(0, 245, 255, 0.2), 
              rgba(191, 0, 255, 0.2));
            text-shadow: 
              0 0 15px #00f5ff,
              0 0 25px #00f5ff,
              0 0 35px #00f5ff;
            box-shadow: 
              0 0 30px rgba(0, 245, 255, 0.5),
              inset 0 0 25px rgba(0, 245, 255, 0.1),
              0 0 60px rgba(0, 245, 255, 0.2);
            transform: translateY(-3px);
          }

          .category-btn.active::before {
            opacity: 1;
            background: linear-gradient(45deg, 
              rgba(0, 245, 255, 0.2), 
              rgba(191, 0, 255, 0.2));
          }

          .category-icon {
            font-size: 22px;
            filter: drop-shadow(0 0 8px currentColor);
            transition: all 0.3s ease;
          }

          .category-btn:hover .category-icon {
            filter: drop-shadow(0 0 15px currentColor);
            transform: scale(1.2) rotate(10deg);
          }

          .category-btn.active .category-icon {
            filter: drop-shadow(0 0 20px currentColor);
            transform: scale(1.3) rotate(15deg);
            animation: icon-pulse 2s ease-in-out infinite;
          }

          @keyframes icon-pulse {
            0%, 100% { transform: scale(1.3) rotate(15deg); }
            50% { transform: scale(1.4) rotate(20deg); }
          }

          .culture-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 20px;
            max-width: 1200px;
            margin: 0 auto;
            perspective: 1000px;
          }

          .culture-card {
            position: relative;
            height: 200px;
            cursor: pointer;
          }

          .card-inner {
            width: 100%;
            height: 100%;
            position: relative;
            background: rgba(15, 15, 30, 0.9);
            border-radius: 15px;
            border: 1px solid rgba(0, 245, 255, 0.3);
            padding: 20px;
            overflow: hidden;
            transition: all 0.3s ease;
          }

          .culture-card:hover .card-inner {
            border-color: rgba(0, 245, 255, 0.5);
            transform: translateY(-2px);
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          }

          .card-glow {
            position: absolute;
            inset: -1px;
            background: rgba(0, 245, 255, 0.2);
            border-radius: 15px;
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: -1;
          }

          .culture-card:hover .card-glow {
            opacity: 1;
          }

          .card-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 12px;
          }

          .card-icon {
            font-size: 32px;
            filter: none;
          }

          .card-title {
            font-family: 'Orbitron', monospace;
            font-size: 20px;
            color: #00f5ff;
            margin: 0;
            font-weight: 600;
          }

          .card-content {
            flex: 1;
          }

          .card-subtitle {
            color: #bf00ff;
            font-size: 14px;
            font-weight: 500;
            margin-bottom: 8px;
          }

          .card-description {
            color: #e0e0e0;
            font-size: 14px;
            line-height: 1.4;
            margin-bottom: 12px;
          }

          .card-meta {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
          }

          .meta-badge {
            background: rgba(0, 245, 255, 0.1);
            color: #00f5ff;
            padding: 3px 8px;
            border-radius: 10px;
            font-size: 11px;
            border: 1px solid rgba(0, 245, 255, 0.3);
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