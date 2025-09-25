import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Head from 'next/head'

// Données des pays
const countries = [
  {
    id: 1,
    name: "France",
    welcome: "Bienvenue",
    flag: "🇫🇷",
    landmark: "Tour Eiffel",
    sound: "Bonjour !",
    position: { x: 48, y: 35 },
    color: "#00f5ff"
  },
  {
    id: 2,
    name: "Japan",
    welcome: "いらっしゃいませ",
    flag: "🇯🇵", 
    landmark: "Mont Fuji",
    sound: "Konnichiwa !",
    position: { x: 85, y: 45 },
    color: "#ff0080"
  },
  {
    id: 3,
    name: "Brazil",
    welcome: "Bem-vindos",
    flag: "🇧🇷",
    landmark: "Christ Rédempteur",
    sound: "Olá !",
    position: { x: 25, y: 65 },
    color: "#bf00ff"
  },
  {
    id: 4,
    name: "Egypt",
    welcome: "أهلاً وسهلاً",
    flag: "🇪🇬",
    landmark: "Pyramides de Gizeh",
    sound: "Ahlan wa sahlan !",
    position: { x: 55, y: 50 },
    color: "#ffaa00"
  },
  {
    id: 5,
    name: "Australia",
    welcome: "G'day mate!",
    flag: "🇦🇺",
    landmark: "Opéra de Sydney",
    sound: "Hello !",
    position: { x: 82, y: 75 },
    color: "#00ff80"
  },
  {
    id: 6,
    name: "Canada",
    welcome: "Welcome / Bienvenue",
    flag: "🇨🇦",
    landmark: "Chutes du Niagara",
    sound: "Hello / Salut !",
    position: { x: 18, y: 30 },
    color: "#ff4080"
  }
]

export default function Carte() {
  const [selectedCountry, setSelectedCountry] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)

  const handleCountryClick = (country) => {
    console.log('Country clicked:', country.name) // Debug
    setSelectedCountry(country)
  }

  const closePopup = () => {
    setSelectedCountry(null)
    setIsPlaying(false)
  }

  const playSound = (sound) => {
    setIsPlaying(true)
    // Simulation du son (remplacez par vraie implémentation audio)
    setTimeout(() => setIsPlaying(false), 2000)
  }

  return (
    <>
      <Head>
        <title>Carte Interactive - Voyage Sans Frontières</title>
      </Head>

      <div className="min-h-screen bg-black relative overflow-hidden">
        {/* Particules d'arrière-plan */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="particle-map"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${4 + Math.random() * 3}s`
              }}
            />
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
            <h1 className="text-3xl font-cyber neon-glow">Carte Interactive</h1>
            <div></div>
          </div>
        </motion.nav>

        {/* Conteneur principal */}
        <div className="flex flex-col items-center justify-center min-h-screen p-8">
          {/* Titre */}
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-5xl font-cyber neon-glow mb-4">
              Explorez le <span className="text-neon-purple">Monde</span>
            </h2>
            <p className="text-xl text-gray-300">
              Cliquez sur les points lumineux pour découvrir chaque culture
            </p>
          </motion.div>

          {/* Carte du monde holographique */}
          <motion.div 
            className="world-map-container"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            <div className="world-map">
              {/* Contours de la carte */}
              <div className="map-outline">
                <svg viewBox="0 0 1000 500" className="w-full h-full">
                  {/* Contours simplifiés des continents */}
                  <path 
                    d="M150,200 Q200,150 250,180 L300,160 Q350,170 380,200 L420,190 Q450,210 480,200 L520,180 Q580,190 620,210"
                    stroke="#00f5ff" 
                    strokeWidth="2" 
                    fill="none" 
                    opacity="0.3"
                    className="continent-line"
                  />
                  <path 
                    d="M500,250 Q550,230 600,260 L650,250 Q700,270 750,260 L800,240 Q850,250 880,270"
                    stroke="#bf00ff" 
                    strokeWidth="2" 
                    fill="none" 
                    opacity="0.3"
                    className="continent-line"
                  />
                  <path 
                    d="M100,350 Q150,330 200,360 L250,350 Q300,370 350,360 L400,340"
                    stroke="#ff0080" 
                    strokeWidth="2" 
                    fill="none" 
                    opacity="0.3"
                    className="continent-line"
                  />
                </svg>
              </div>

              {/* Points de pays interactifs */}
              {countries.map((country) => (
                <motion.div
                  key={country.id}
                  className="country-point"
                  style={{
                    left: `${country.position.x}%`,
                    top: `${country.position.y}%`,
                    '--country-color': country.color
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log('Country clicked:', country.name);
                    handleCountryClick(country);
                  }}
                  onMouseEnter={() => console.log('Hovering:', country.name)}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.8 }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + country.id * 0.2 }}
                >
                  <div className="point-inner"></div>
                  <div className="point-ring"></div>
                  <div className="point-pulse"></div>
                </motion.div>
              ))}

              {/* Lignes de connexion animées */}
              <div className="connection-lines">
                {[...Array(8)].map((_, i) => (
                  <div 
                    key={i}
                    className="connection-line"
                    style={{
                      left: `${Math.random() * 80 + 10}%`,
                      top: `${Math.random() * 60 + 20}%`,
                      transform: `rotate(${Math.random() * 360}deg)`,
                      animationDelay: `${i * 0.5}s`
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Popup holographique */}
          <AnimatePresence>
            {selectedCountry && (
              <motion.div
                className="country-popup-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closePopup}
              >
                <motion.div
                  className="country-popup"
                  initial={{ scale: 0, rotateY: -90 }}
                  animate={{ scale: 1, rotateY: 0 }}
                  exit={{ scale: 0, rotateY: 90 }}
                  transition={{ type: "spring", damping: 15 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="popup-header">
                    <h3 className="text-3xl font-cyber neon-glow">
                      {selectedCountry.flag} {selectedCountry.name}
                    </h3>
                    <button 
                      onClick={closePopup}
                      className="close-button"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="popup-content">
                    <div className="welcome-text">
                      <span className="typing-text">
                        {selectedCountry.welcome}
                      </span>
                    </div>

                    <div className="landmark-info">
                      <div className="landmark-name">
                        📍 {selectedCountry.landmark}
                      </div>
                    </div>

                    <motion.button
                      className="sound-button"
                      onClick={() => playSound(selectedCountry.sound)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      disabled={isPlaying}
                    >
                      {isPlaying ? (
                        <>🔊 {selectedCountry.sound}</>
                      ) : (
                        <>🎵 Écouter le son</>
                      )}
                    </motion.button>
                  </div>

                  <div className="popup-border"></div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <style jsx>{`
          .particle-map {
            position: absolute;
            width: 2px;
            height: 2px;
            background: #00f5ff;
            border-radius: 50%;
            animation: float-map infinite linear;
            box-shadow: 0 0 6px #00f5ff;
          }

          @keyframes float-map {
            0% { transform: translateY(0) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
          }

          .world-map-container {
            width: 900px;
            height: 500px;
            position: relative;
            margin: 0 auto;
          }

          .world-map {
            width: 100%;
            height: 100%;
            position: relative;
            background: radial-gradient(ellipse at center, rgba(0, 245, 255, 0.1), transparent 70%);
            border-radius: 20px;
            border: 2px solid rgba(0, 245, 255, 0.3);
            box-shadow: 
              0 0 30px rgba(0, 245, 255, 0.3),
              inset 0 0 30px rgba(0, 245, 255, 0.1);
            z-index: 1;
          }

          .map-outline {
            position: absolute;
            inset: 0;
            padding: 20px;
            pointer-events: none;
            z-index: 2;
          }

          .continent-line {
            animation: draw-line 3s ease-in-out infinite;
          }

          @keyframes draw-line {
            0%, 100% { stroke-dasharray: 0, 1000; }
            50% { stroke-dasharray: 1000, 0; }
          }

          .country-point {
            position: absolute;
            width: 50px;
            height: 50px;
            cursor: pointer;
            transform: translate(-50%, -50%);
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
          }

          .country-point:hover {
            background: rgba(255, 255, 255, 0.1);
          }

          .point-inner {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: var(--country-color);
            box-shadow: 0 0 15px var(--country-color);
            z-index: 3;
            position: relative;
          }

          .point-ring {
            width: 20px;
            height: 20px;
            border: 2px solid var(--country-color);
            border-radius: 50%;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            animation: rotate 4s linear infinite;
            z-index: 2;
          }

          .point-pulse {
            width: 30px;
            height: 30px;
            border: 1px solid var(--country-color);
            border-radius: 50%;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            animation: pulse-ring 2s ease-in-out infinite;
            z-index: 1;
          }

          @keyframes rotate {
            0% { transform: translate(-50%, -50%) rotate(0deg); }
            100% { transform: translate(-50%, -50%) rotate(360deg); }
          }

          @keyframes pulse-ring {
            0% { transform: translate(-50%, -50%) scale(0.8); opacity: 1; }
            100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
          }

          .connection-lines {
            position: absolute;
            inset: 0;
            pointer-events: none;
            z-index: 5;
          }

          .connection-line {
            position: absolute;
            width: 100px;
            height: 1px;
            background: linear-gradient(90deg, transparent, #00f5ff, transparent);
            animation: flow-line 3s ease-in-out infinite;
          }

          @keyframes flow-line {
            0%, 100% { opacity: 0; transform-origin: left; transform: scaleX(0); }
            50% { opacity: 0.6; transform: scaleX(1); }
          }

          .country-popup-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            backdrop-filter: blur(10px);
          }

          .country-popup {
            background: linear-gradient(135deg, rgba(0, 245, 255, 0.1), rgba(191, 0, 255, 0.1));
            border: 2px solid rgba(0, 245, 255, 0.5);
            border-radius: 20px;
            padding: 30px;
            max-width: 400px;
            position: relative;
            backdrop-filter: blur(20px);
            box-shadow: 
              0 0 40px rgba(0, 245, 255, 0.3),
              inset 0 0 40px rgba(0, 245, 255, 0.1);
          }

          .popup-border {
            position: absolute;
            inset: -2px;
            border-radius: 20px;
            background: linear-gradient(45deg, #00f5ff, #bf00ff, #ff0080, #00f5ff);
            background-size: 400% 400%;
            animation: gradient-border 3s ease infinite;
            z-index: -1;
            padding: 2px;
          }

          .popup-border::before {
            content: '';
            position: absolute;
            inset: 2px;
            background: rgba(0, 0, 0, 0.9);
            border-radius: 18px;
          }

          @keyframes gradient-border {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }

          .popup-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
          }

          .close-button {
            background: none;
            border: none;
            color: #ff0080;
            font-size: 24px;
            cursor: pointer;
            padding: 5px;
            border-radius: 50%;
            width: 35px;
            height: 35px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
          }

          .close-button:hover {
            background: rgba(255, 0, 128, 0.2);
            text-shadow: 0 0 10px #ff0080;
          }

          .popup-content {
            text-align: center;
          }

          .welcome-text {
            font-size: 28px;
            color: #00f5ff;
            margin-bottom: 20px;
            font-family: 'Orbitron', monospace;
            text-shadow: 0 0 15px #00f5ff;
          }

          .typing-text {
            animation: typing 2s steps(20) forwards;
            overflow: hidden;
            border-right: 2px solid #00f5ff;
            white-space: nowrap;
            display: inline-block;
          }

          @keyframes typing {
            from { width: 0; }
            to { width: 100%; }
          }

          .landmark-info {
            margin-bottom: 25px;
          }

          .landmark-name {
            color: #bf00ff;
            font-size: 18px;
            font-family: 'Orbitron', monospace;
            text-shadow: 0 0 10px #bf00ff;
          }

          .sound-button {
            background: linear-gradient(45deg, #bf00ff, #ff0080);
            border: 2px solid rgba(191, 0, 255, 0.5);
            color: white;
            padding: 12px 24px;
            border-radius: 25px;
            font-family: 'Orbitron', monospace;
            font-size: 16px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 0 20px rgba(191, 0, 255, 0.3);
          }

          .sound-button:hover:not(:disabled) {
            box-shadow: 0 0 30px rgba(191, 0, 255, 0.5);
            text-shadow: 0 0 10px white;
          }

          .sound-button:disabled {
            opacity: 0.7;
            cursor: not-allowed;
          }

          @media (max-width: 768px) {
            .world-map-container {
              width: 95vw;
              height: 300px;
            }
            
            .country-popup {
              margin: 20px;
              max-width: calc(100vw - 40px);
            }
          }
        `}</style>
      </div>
    </>
  )
}