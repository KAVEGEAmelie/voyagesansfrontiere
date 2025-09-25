import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Head from 'next/head'

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <>
      <Head>
        <title>Voyage Sans Frontières - IAI WebJam 2025</title>
        <meta name="description" content="Un monde connecté sans barrières" />
      </Head>

      <div className="min-h-screen bg-black overflow-hidden relative">
        {/* Particules d'arrière-plan */}
        <div className="absolute inset-0">
          <div className="particles-container">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className={`particle ${i % 3 === 0 ? 'particle-blue' : i % 3 === 1 ? 'particle-purple' : 'particle-pink'}`}
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }}
              />
            ))}
          </div>
        </div>

        {/* Navigation */}
        <motion.nav 
          className="relative z-50 p-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-between items-center">
            <div className="text-neon-blue font-cyber text-xl neon-glow">
              IAI WEBJAM 2025
            </div>
            <div className="flex space-x-6">
              <Link href="/carte" className="nav-link">Carte</Link>
              <Link href="/cultures" className="nav-link">Cultures</Link>
              <Link href="/playlist" className="nav-link">Playlist</Link>
              <Link href="/solidarite" className="nav-link">Solidarité</Link>
              <Link href="/futur" className="nav-link">Futur</Link>
            </div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <div className="flex items-center justify-center min-h-screen relative">
          {/* Globe 3D Container */}
          <motion.div 
            className="globe-container"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.3 }}
          >
            <div className="globe-3d">
              <div className="globe-inner">
                <div className="globe-wireframe"></div>
                <div className="globe-glow"></div>
              </div>
            </div>
          </motion.div>

          {/* Titre principal */}
          <motion.div 
            className="absolute text-center z-10"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <h1 className="text-6xl md:text-8xl font-cyber neon-glow mb-8">
              Voyage Sans<br />
              <span className="text-neon-purple">Frontières</span>
            </h1>
            <p className="text-xl text-gray-300 mb-12">
              Découvrez un monde connecté au-delà des barrières
            </p>
            
            {/* Bouton CTA */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/carte">
                <button className="cyber-button hologram-border px-12 py-4 text-xl font-cyber neon-glow">
                  Explorer le Monde
                </button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Orbites autour du globe */}
          <div className="orbit-container">
            <div className="orbit orbit-1">
              <div className="orbit-dot orbit-dot-1"></div>
            </div>
            <div className="orbit orbit-2">
              <div className="orbit-dot orbit-dot-2"></div>
            </div>
            <div className="orbit orbit-3">
              <div className="orbit-dot orbit-dot-3"></div>
            </div>
          </div>
        </div>

        {/* Indicateur de scroll */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="scroll-indicator">
            <div className="scroll-dot"></div>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .particles-container {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }

        .particle {
          position: absolute;
          width: 2px;
          height: 2px;
          border-radius: 50%;
          animation: float infinite linear;
        }

        .particle-blue {
          background: #00f5ff;
          box-shadow: 0 0 6px #00f5ff;
        }

        .particle-purple {
          background: #bf00ff;
          box-shadow: 0 0 6px #bf00ff;
        }

        .particle-pink {
          background: #ff0080;
          box-shadow: 0 0 6px #ff0080;
        }

        @keyframes float {
          from {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          to {
            transform: translateY(-10vh) rotate(360deg);
            opacity: 0;
          }
        }

        .nav-link {
          color: #00f5ff;
          font-family: 'Orbitron', monospace;
          padding: 8px 16px;
          border: 1px solid transparent;
          transition: all 0.3s ease;
        }

        .nav-link:hover {
          border-color: #00f5ff;
          text-shadow: 0 0 10px #00f5ff;
          background: rgba(0, 245, 255, 0.1);
        }

        .globe-container {
          width: 400px;
          height: 400px;
          position: relative;
        }

        .globe-3d {
          width: 100%;
          height: 100%;
          position: relative;
          animation: rotate 20s infinite linear;
        }

        .globe-inner {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          position: relative;
          background: radial-gradient(circle at 30% 30%, rgba(0, 245, 255, 0.2), transparent 50%);
        }

        .globe-wireframe {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 2px solid #00f5ff;
          position: absolute;
          opacity: 0.6;
          box-shadow: 
            0 0 20px rgba(0, 245, 255, 0.5),
            inset 0 0 20px rgba(0, 245, 255, 0.2);
        }

        .globe-wireframe::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 2px;
          background: #00f5ff;
          opacity: 0.5;
          transform: translateY(-50%);
        }

        .globe-wireframe::after {
          content: '';
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 2px;
          background: #00f5ff;
          opacity: 0.5;
          transform: translateX(-50%);
        }

        .globe-glow {
          position: absolute;
          width: 120%;
          height: 120%;
          top: -10%;
          left: -10%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0, 245, 255, 0.1), transparent 70%);
          animation: pulse 3s ease-in-out infinite;
        }

        @keyframes rotate {
          from { transform: rotateY(0deg); }
          to { transform: rotateY(360deg); }
        }

        @keyframes pulse {
          0%, 100% { 
            transform: scale(1);
            opacity: 0.3;
          }
          50% { 
            transform: scale(1.1);
            opacity: 0.6;
          }
        }

        .orbit-container {
          position: absolute;
          width: 600px;
          height: 600px;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
        }

        .orbit {
          position: absolute;
          border: 1px solid rgba(0, 245, 255, 0.2);
          border-radius: 50%;
        }

        .orbit-1 {
          width: 500px;
          height: 500px;
          top: 50px;
          left: 50px;
          animation: orbit-rotate 30s linear infinite;
        }

        .orbit-2 {
          width: 400px;
          height: 400px;
          top: 100px;
          left: 100px;
          animation: orbit-rotate 25s linear infinite reverse;
        }

        .orbit-3 {
          width: 300px;
          height: 300px;
          top: 150px;
          left: 150px;
          animation: orbit-rotate 35s linear infinite;
        }

        .orbit-dot {
          position: absolute;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          top: -4px;
          left: -4px;
        }

        .orbit-dot-1 {
          background: #00f5ff;
          box-shadow: 0 0 10px #00f5ff;
        }

        .orbit-dot-2 {
          background: #bf00ff;
          box-shadow: 0 0 10px #bf00ff;
        }

        .orbit-dot-3 {
          background: #ff0080;
          box-shadow: 0 0 10px #ff0080;
        }

        @keyframes orbit-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .scroll-indicator {
          width: 30px;
          height: 50px;
          border: 2px solid #00f5ff;
          border-radius: 15px;
          position: relative;
        }

        .scroll-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #00f5ff;
          position: absolute;
          top: 10px;
          left: 50%;
          transform: translateX(-50%);
          animation: scroll-move 2s ease-in-out infinite;
        }

        @keyframes scroll-move {
          0% { top: 10px; opacity: 1; }
          100% { top: 30px; opacity: 0; }
        }
      `}</style>
    </>
  )
}