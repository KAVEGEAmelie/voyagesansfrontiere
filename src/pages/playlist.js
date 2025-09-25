import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Head from 'next/head'

// Données musicales par continent
const musicData = {
  africa: {
    name: "Afrique",
    color: "#ff6b35",
    icon: "🌍",
    tracks: [
      { id: 1, title: "Afrobeat Spirit", artist: "Kuti Legacy", duration: "4:23", region: "Nigeria" },
      { id: 2, title: "Desert Dreams", artist: "Sahara Winds", duration: "3:45", region: "Morocco" },
      { id: 3, title: "Ubuntu Soul", artist: "Cape Town Collective", duration: "5:12", region: "South Africa" },
      { id: 4, title: "Nile Rhythms", artist: "Cairo Sessions", duration: "4:01", region: "Egypt" }
    ]
  },
  asia: {
    name: "Asie",
    color: "#ff0080",
    icon: "🎋",
    tracks: [
      { id: 5, title: "Sakura Meditation", artist: "Zen Garden", duration: "6:18", region: "Japan" },
      { id: 6, title: "Bollywood Fusion", artist: "Mumbai Express", duration: "4:35", region: "India" },
      { id: 7, title: "Silk Road", artist: "Ancient Paths", duration: "7:22", region: "China" },
      { id: 8, title: "K-Pop Revolution", artist: "Seoul Stars", duration: "3:28", region: "South Korea" }
    ]
  },
  europe: {
    name: "Europe",
    color: "#00f5ff",
    icon: "🏰",
    tracks: [
      { id: 9, title: "Flamenco Passion", artist: "Andalusian Fire", duration: "4:55", region: "Spain" },
      { id: 10, title: "Alpine Echoes", artist: "Mountain Strings", duration: "5:33", region: "Switzerland" },
      { id: 11, title: "Celtic Winds", artist: "Irish Mist", duration: "4:17", region: "Ireland" },
      { id: 12, title: "Midnight in Paris", artist: "Seine Café", duration: "3:52", region: "France" }
    ]
  },
  america: {
    name: "Amériques",
    color: "#bf00ff",
    icon: "🗽",
    tracks: [
      { id: 13, title: "Jazz Legends", artist: "Harlem Nights", duration: "6:45", region: "USA" },
      { id: 14, title: "Samba Carnival", artist: "Rio Beats", duration: "4:12", region: "Brazil" },
      { id: 15, title: "Tango Argentino", artist: "Buenos Aires", duration: "5:28", region: "Argentina" },
      { id: 16, title: "Reggae Vibes", artist: "Kingston Roots", duration: "4:33", region: "Jamaica" }
    ]
  },
  oceania: {
    name: "Océanie",
    color: "#00ff80",
    icon: "🏄‍♂️",
    tracks: [
      { id: 17, title: "Didgeridoo Dreams", artist: "Outback Sounds", duration: "8:15", region: "Australia" },
      { id: 18, title: "Island Paradise", artist: "Pacific Waves", duration: "4:07", region: "Fiji" },
      { id: 19, title: "Maori Chants", artist: "Aotearoa Spirit", duration: "5:44", region: "New Zealand" },
      { id: 20, title: "Tropical Sunset", artist: "Polynesian Dreams", duration: "3:59", region: "Tahiti" }
    ]
  }
}

export default function Playlist() {
  const [selectedContinent, setSelectedContinent] = useState('africa')
  const [currentTrack, setCurrentTrack] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(75)
  const [shuffleMode, setShuffleMode] = useState(false)
  const [audioVisualization, setAudioVisualization] = useState([])

  const audioVisualizationRef = useRef(null)

  // Génération de la visualisation audio
  useEffect(() => {
    const generateVisualization = () => {
      if (isPlaying) {
        const bars = Array.from({length: 64}, () => Math.random() * 100)
        setAudioVisualization(bars)
      } else {
        setAudioVisualization(Array(64).fill(5))
      }
    }

    const interval = setInterval(generateVisualization, 100)
    return () => clearInterval(interval)
  }, [isPlaying])

  // Simulation du temps de lecture
  useEffect(() => {
    let interval = null
    if (isPlaying && currentTrack) {
      interval = setInterval(() => {
        setCurrentTime(time => {
          const trackDuration = parseFloat(currentTrack.duration.replace(':', '.'))
          if (time >= trackDuration * 60) {
            // Passer au morceau suivant
            handleNextTrack()
            return 0
          }
          return time + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, currentTrack])

  const handlePlayPause = (track = null) => {
    if (track && track !== currentTrack) {
      setCurrentTrack(track)
      setCurrentTime(0)
      setIsPlaying(true)
    } else {
      setIsPlaying(!isPlaying)
    }
  }

  const handleNextTrack = () => {
    const allTracks = Object.values(musicData).flatMap(continent => continent.tracks)
    const currentIndex = allTracks.findIndex(track => track.id === currentTrack?.id)
    const nextIndex = shuffleMode ? 
      Math.floor(Math.random() * allTracks.length) : 
      (currentIndex + 1) % allTracks.length
    
    setCurrentTrack(allTracks[nextIndex])
    setCurrentTime(0)
  }

  const handlePreviousTrack = () => {
    const allTracks = Object.values(musicData).flatMap(continent => continent.tracks)
    const currentIndex = allTracks.findIndex(track => track.id === currentTrack?.id)
    const prevIndex = (currentIndex - 1 + allTracks.length) % allTracks.length
    
    setCurrentTrack(allTracks[prevIndex])
    setCurrentTime(0)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getCurrentContinentData = () => {
    if (!currentTrack) return musicData[selectedContinent]
    
    for (const [key, continent] of Object.entries(musicData)) {
      if (continent.tracks.some(track => track.id === currentTrack.id)) {
        return continent
      }
    }
    return musicData[selectedContinent]
  }

  return (
    <>
      <Head>
        <title>Playlist Mondiale - Voyage Sans Frontières</title>
      </Head>

      <div className="min-h-screen bg-black relative overflow-hidden">
        {/* Visualisation audio d'arrière-plan */}
        <div className="audio-bg-visualization">
          {audioVisualization.map((height, index) => (
            <div
              key={index}
              className="audio-bar"
              style={{
                height: `${height}%`,
                animationDelay: `${index * 0.05}s`,
                backgroundColor: getCurrentContinentData().color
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
            <h1 className="text-3xl font-cyber neon-glow">Playlist Mondiale</h1>
            <div></div>
          </div>
        </motion.nav>

        {/* Interface principale */}
        <div className="flex flex-col lg:flex-row h-screen pt-20 pb-32">
          {/* Sélecteur de continents */}
          <motion.div 
            className="lg:w-1/4 p-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl font-cyber neon-glow mb-6">Continents</h2>
            <div className="continent-selector">
              {Object.entries(musicData).map(([key, continent]) => (
                <motion.button
                  key={key}
                  className={`continent-btn ${selectedContinent === key ? 'active' : ''}`}
                  onClick={() => setSelectedContinent(key)}
                  style={{ '--continent-color': continent.color }}
                  whileHover={{ scale: 1.05, x: 10 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="continent-icon">{continent.icon}</span>
                  <span className="continent-name">{continent.name}</span>
                  <div className="continent-glow"></div>
                </motion.button>
              ))}
            </div>

            {/* Contrôles de mode */}
            <div className="mode-controls">
              <motion.button
                className={`mode-btn ${shuffleMode ? 'active' : ''}`}
                onClick={() => setShuffleMode(!shuffleMode)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                🔀 Shuffle
              </motion.button>
            </div>
          </motion.div>

          {/* Liste des morceaux */}
          <motion.div 
            className="lg:w-1/2 p-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="playlist-container">
              <div 
                className="playlist-header"
                style={{ '--continent-color': musicData[selectedContinent].color }}
              >
                <div className="continent-display">
                  <span className="continent-icon-large">
                    {musicData[selectedContinent].icon}
                  </span>
                  <div>
                    <h3 className="continent-title">
                      {musicData[selectedContinent].name}
                    </h3>
                    <p className="track-count">
                      {musicData[selectedContinent].tracks.length} morceaux
                    </p>
                  </div>
                </div>
              </div>

              <div className="tracks-list">
                <AnimatePresence mode="wait">
                  {musicData[selectedContinent].tracks.map((track, index) => (
                    <motion.div
                      key={track.id}
                      className={`track-item ${currentTrack?.id === track.id ? 'active' : ''}`}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => handlePlayPause(track)}
                      whileHover={{ x: 10, scale: 1.02 }}
                    >
                      <div className="track-info">
                        <div className="track-number">{index + 1}</div>
                        <div className="track-details">
                          <h4 className="track-title">{track.title}</h4>
                          <p className="track-artist">{track.artist} • {track.region}</p>
                        </div>
                      </div>
                      <div className="track-controls">
                        <span className="track-duration">{track.duration}</span>
                        <button className="play-btn">
                          {currentTrack?.id === track.id && isPlaying ? '⏸️' : '▶️'}
                        </button>
                      </div>
                      <div className="track-wave"></div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Lecteur audio circulaire */}
          <motion.div 
            className="lg:w-1/4 p-8 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="circular-player">
              <div 
                className="player-ring"
                style={{ '--player-color': getCurrentContinentData().color }}
              >
                <svg viewBox="0 0 200 200" className="progress-ring">
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="4"
                    fill="none"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    stroke={getCurrentContinentData().color}
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 90}`}
                    strokeDashoffset={`${2 * Math.PI * 90 * (1 - (currentTrack ? currentTime / (parseFloat(currentTrack.duration.replace(':', '.')) * 60) : 0))}`}
                    className="progress-circle"
                  />
                </svg>
                
                <div className="player-center">
                  <div className="now-playing">
                    {currentTrack ? (
                      <div className="current-track-info">
                        <h4 className="current-title">{currentTrack.title}</h4>
                        <p className="current-artist">{currentTrack.artist}</p>
                        <div className="time-info">
                          {formatTime(currentTime)} / {currentTrack.duration}
                        </div>
                      </div>
                    ) : (
                      <div className="no-track">
                        <div className="music-icon">🎵</div>
                        <p>Sélectionnez un morceau</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Contrôles principaux */}
              <div className="main-controls">
                <motion.button
                  className="control-btn"
                  onClick={handlePreviousTrack}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  disabled={!currentTrack}
                >
                  ⏮️
                </motion.button>

                <motion.button
                  className="play-pause-btn"
                  onClick={() => handlePlayPause()}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  disabled={!currentTrack}
                  style={{ '--btn-color': getCurrentContinentData().color }}
                >
                  {isPlaying ? '⏸️' : '▶️'}
                </motion.button>

                <motion.button
                  className="control-btn"
                  onClick={handleNextTrack}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                  disabled={!currentTrack}
                >
                  ⏭️
                </motion.button>
              </div>

              {/* Contrôle du volume */}
              <div className="volume-control">
                <span className="volume-icon">🔊</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="volume-slider"
                  style={{ '--slider-color': getCurrentContinentData().color }}
                />
                <span className="volume-value">{volume}%</span>
              </div>
            </div>
          </motion.div>
        </div>

        <style jsx>{`
          .audio-bg-visualization {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            height: 100px;
            display: flex;
            align-items: end;
            justify-content: center;
            gap: 2px;
            opacity: 0.3;
            z-index: 1;
          }

          .audio-bar {
            width: 4px;
            min-height: 5px;
            transition: height 0.1s ease;
            border-radius: 2px 2px 0 0;
            animation: audio-pulse 0.5s ease-in-out infinite alternate;
          }

          @keyframes audio-pulse {
            to { opacity: 0.7; }
          }

          .continent-selector {
            display: flex;
            flex-direction: column;
            gap: 12px;
          }

          .continent-btn {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px 20px;
            background: rgba(0, 0, 0, 0.3);
            border: 2px solid transparent;
            border-radius: 15px;
            color: #888;
            font-family: 'Orbitron', monospace;
            cursor: pointer;
            position: relative;
            overflow: hidden;
            transition: all 0.3s ease;
          }

          .continent-btn:hover {
            border-color: var(--continent-color);
            color: var(--continent-color);
            background: rgba(0, 0, 0, 0.5);
            box-shadow: 0 0 20px rgba(255, 255, 255, 0.1);
          }

          .continent-btn.active {
            border-color: var(--continent-color);
            color: var(--continent-color);
            background: rgba(255, 255, 255, 0.05);
            text-shadow: 0 0 10px var(--continent-color);
          }

          .continent-icon {
            font-size: 24px;
            filter: drop-shadow(0 0 8px var(--continent-color));
          }

          .continent-name {
            font-size: 16px;
            font-weight: 600;
          }

          .continent-glow {
            position: absolute;
            inset: 0;
            background: linear-gradient(90deg, transparent, var(--continent-color), transparent);
            opacity: 0;
            transition: opacity 0.3s ease;
          }

          .continent-btn:hover .continent-glow {
            opacity: 0.1;
            animation: slide-glow 2s ease-in-out infinite;
          }

          @keyframes slide-glow {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }

          .mode-controls {
            margin-top: 30px;
          }

          .mode-btn {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 10px 16px;
            background: rgba(0, 245, 255, 0.1);
            border: 2px solid rgba(0, 245, 255, 0.3);
            border-radius: 20px;
            color: #00f5ff;
            font-family: 'Orbitron', monospace;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .mode-btn:hover {
            background: rgba(0, 245, 255, 0.2);
            box-shadow: 0 0 15px rgba(0, 245, 255, 0.3);
          }

          .mode-btn.active {
            background: rgba(0, 245, 255, 0.3);
            text-shadow: 0 0 10px #00f5ff;
          }

          .playlist-container {
            background: rgba(0, 0, 0, 0.4);
            border-radius: 20px;
            border: 2px solid rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
            overflow: hidden;
            height: 600px;
          }

          .playlist-header {
            padding: 25px;
            background: linear-gradient(135deg, 
              rgba(255, 255, 255, 0.05), 
              rgba(255, 255, 255, 0.1));
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          }

          .continent-display {
            display: flex;
            align-items: center;
            gap: 20px;
          }

          .continent-icon-large {
            font-size: 60px;
            filter: drop-shadow(0 0 15px var(--continent-color));
          }

          .continent-title {
            font-family: 'Orbitron', monospace;
            font-size: 28px;
            color: var(--continent-color);
            text-shadow: 0 0 15px var(--continent-color);
            margin: 0;
          }

          .track-count {
            color: #888;
            margin: 5px 0 0;
          }

          .tracks-list {
            padding: 20px;
            height: calc(100% - 140px);
            overflow-y: auto;
          }

          .tracks-list::-webkit-scrollbar {
            width: 6px;
          }

          .tracks-list::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 3px;
          }

          .tracks-list::-webkit-scrollbar-thumb {
            background: #00f5ff;
            border-radius: 3px;
          }

          .track-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 15px 20px;
            margin-bottom: 8px;
            background: rgba(255, 255, 255, 0.02);
            border-radius: 12px;
            border: 1px solid transparent;
            cursor: pointer;
            position: relative;
            overflow: hidden;
            transition: all 0.3s ease;
          }

          .track-item:hover {
            background: rgba(255, 255, 255, 0.05);
            border-color: rgba(0, 245, 255, 0.3);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
          }

          .track-item.active {
            background: rgba(0, 245, 255, 0.1);
            border-color: #00f5ff;
            box-shadow: 0 0 20px rgba(0, 245, 255, 0.3);
          }

          .track-info {
            display: flex;
            align-items: center;
            gap: 15px;
            flex: 1;
          }

          .track-number {
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(0, 245, 255, 0.2);
            border-radius: 50%;
            color: #00f5ff;
            font-family: 'Orbitron', monospace;
            font-size: 14px;
            font-weight: 600;
          }

          .track-details h4 {
            color: #fff;
            margin: 0 0 5px;
            font-size: 16px;
            font-weight: 600;
          }

          .track-details p {
            color: #888;
            margin: 0;
            font-size: 14px;
          }

          .track-controls {
            display: flex;
            align-items: center;
            gap: 15px;
          }

          .track-duration {
            color: #888;
            font-family: 'Orbitron', monospace;
            font-size: 14px;
          }

          .play-btn {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: linear-gradient(45deg, #00f5ff, #bf00ff);
            border: none;
            color: white;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 16px;
            transition: all 0.3s ease;
          }

          .play-btn:hover {
            transform: scale(1.1);
            box-shadow: 0 0 20px rgba(0, 245, 255, 0.5);
          }

          .track-wave {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: 2px;
            background: linear-gradient(90deg, 
              transparent, 
              #00f5ff, 
              transparent);
            opacity: 0;
            transition: opacity 0.3s ease;
          }

          .track-item.active .track-wave {
            opacity: 1;
            animation: wave-flow 2s ease-in-out infinite;
          }

          @keyframes wave-flow {
            0%, 100% { transform: translateX(-100%); }
            50% { transform: translateX(100%); }
          }

          .circular-player {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 30px;
          }

          .player-ring {
            position: relative;
            width: 280px;
            height: 280px;
          }

          .progress-ring {
            width: 100%;
            height: 100%;
            transform: rotate(-90deg);
          }

          .progress-circle {
            transition: stroke-dashoffset 0.3s ease;
            filter: drop-shadow(0 0 10px var(--player-color));
          }

          .player-center {
            position: absolute;
            inset: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: radial-gradient(circle, 
              rgba(0, 0, 0, 0.8), 
              rgba(0, 0, 0, 0.9));
            border-radius: 50%;
            border: 2px solid rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(20px);
          }

          .now-playing {
            text-align: center;
            padding: 20px;
          }

          .current-track-info h4 {
            color: #fff;
            font-family: 'Orbitron', monospace;
            font-size: 18px;
            margin: 0 0 8px;
            text-shadow: 0 0 10px var(--player-color);
          }

          .current-track-info p {
            color: #888;
            font-size: 14px;
            margin: 0 0 10px;
          }

          .time-info {
            color: var(--player-color);
            font-family: 'Orbitron', monospace;
            font-size: 12px;
            text-shadow: 0 0 8px var(--player-color);
          }

          .no-track {
            color: #666;
          }

          .music-icon {
            font-size: 40px;
            margin-bottom: 10px;
            opacity: 0.5;
          }

          .main-controls {
            display: flex;
            align-items: center;
            gap: 20px;
          }

          .control-btn {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.1);
            border: 2px solid rgba(255, 255, 255, 0.2);
            color: #fff;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            transition: all 0.3s ease;
          }

          .control-btn:hover:not(:disabled) {
            background: rgba(255, 255, 255, 0.2);
            border-color: rgba(255, 255, 255, 0.4);
            box-shadow: 0 0 15px rgba(255, 255, 255, 0.3);
          }

          .control-btn:disabled {
            opacity: 0.3;
            cursor: not-allowed;
          }

          .play-pause-btn {
            width: 70px;
            height: 70px;
            border-radius: 50%;
            background: linear-gradient(45deg, var(--btn-color), rgba(255, 255, 255, 0.1));
            border: 3px solid var(--btn-color);
            color: white;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 28px;
            box-shadow: 0 0 20px rgba(255, 255, 255, 0.2);
            transition: all 0.3s ease;
          }

          .play-pause-btn:hover:not(:disabled) {
            transform: scale(1.1);
            box-shadow: 0 0 30px var(--btn-color);
          }

          .play-pause-btn:disabled {
            opacity: 0.3;
            cursor: not-allowed;
          }

          .volume-control {
            display: flex;
            align-items: center;
            gap: 10px;
            background: rgba(0, 0, 0, 0.3);
            padding: 15px 20px;
            border-radius: 25px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
          }

          .volume-icon {
            font-size: 18px;
            color: #888;
          }

          .volume-slider {
            width: 100px;
            height: 6px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 3px;
            outline: none;
            cursor: pointer;
            appearance: none;
          }

          .volume-slider::-webkit-slider-thumb {
            appearance: none;
            width: 16px;
            height: 16px;
            background: var(--slider-color);
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 0 10px var(--slider-color);
          }

          .volume-value {
            color: var(--slider-color);
            font-family: 'Orbitron', monospace;
            font-size: 12px;
            min-width: 30px;
            text-align: center;
          }

          @media (max-width: 1024px) {
            .flex-col.lg\\:flex-row {
              flex-direction: column;
            }
            
            .lg\\:w-1\\/4, .lg\\:w-1\\/2 {
              width: 100%;
            }
            
            .player-ring {
              width: 200px;
              height: 200px;
            }
            
            .continent-selector {
              flex-direction: row;
              flex-wrap: wrap;
              gap: 8px;
            }
            
            .continent-btn {
              flex: 1;
              min-width: 120px;
            }
          }
        `}</style>
      </div>
    </>
  )
}