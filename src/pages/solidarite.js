import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import Head from 'next/head'

// Citations inspirantes prédéfinies
const inspirationalQuotes = [
  {
    id: 1,
    text: "Nous sommes tous des citoyens du monde, et l'humanité est notre famille.",
    author: "Cicéron",
    country: "🏛️",
    theme: "unité"
  },
  {
    id: 2,
    text: "La diversité est la richesse de l'humanité, l'unité est sa force.",
    author: "Anonyme",
    country: "🌍",
    theme: "diversité"
  },
  {
    id: 3,
    text: "Un seul monde, une seule humanité, mille cultures à célébrer.",
    author: "Proverbe moderne",
    country: "🤝",
    theme: "célébration"
  },
  {
    id: 4,
    text: "Les frontières ne sont que des lignes sur une carte, l'amour les transcende toutes.",
    author: "Victor Hugo",
    country: "🇫🇷",
    theme: "amour"
  },
  {
    id: 5,
    text: "Dans la diversité des langues, nous trouvons l'harmonie de l'humanité.",
    author: "Nelson Mandela",
    country: "🇿🇦",
    theme: "langues"
  },
  {
    id: 6,
    text: "Seule la compréhension mutuelle peut construire un monde sans haine.",
    author: "Gandhi",
    country: "🇮🇳",
    theme: "paix"
  },
  {
    id: 7,
    text: "Chaque culture est un rayon de soleil qui illumine l'humanité.",
    author: "Rumi",
    country: "🕌",
    theme: "culture"
  },
  {
    id: 8,
    text: "Nous n'héritons pas de la terre de nos ancêtres, nous l'empruntons à nos enfants.",
    author: "Proverbe amérindien",
    country: "🦅",
    theme: "futur"
  }
]

// Messages de solidarité soumis par les utilisateurs (simulé)
const userMessages = [
  {
    id: 101,
    text: "Ensemble, nous sommes plus forts face aux défis du monde.",
    author: "Sarah, France",
    timestamp: "Il y a 2h",
    likes: 24
  },
  {
    id: 102,
    text: "La musique unit nos coeurs au-delà des frontières.",
    author: "Yuki, Japon",
    timestamp: "Il y a 5h",
    likes: 18
  },
  {
    id: 103,
    text: "Chaque sourire partagé construit un pont entre les peuples.",
    author: "Ahmed, Maroc",
    timestamp: "Il y a 1j",
    likes: 31
  }
]

export default function Solidarite() {
  const [currentQuote, setCurrentQuote] = useState(0)
  const [typingText, setTypingText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [userMessage, setUserMessage] = useState("")
  const [userName, setUserName] = useState("")
  const [messages, setMessages] = useState(userMessages)
  const [floatingElements, setFloatingElements] = useState([])

  // Machine à écrire pour les citations
  useEffect(() => {
    const quote = inspirationalQuotes[currentQuote]
    let index = 0
    setTypingText("")
    setIsTyping(true)

    const typingInterval = setInterval(() => {
      if (index < quote.text.length) {
        setTypingText(quote.text.slice(0, index + 1))
        index++
      } else {
        clearInterval(typingInterval)
        setIsTyping(false)
        
        // Passer à la citation suivante après 4 secondes
        setTimeout(() => {
          setCurrentQuote((prev) => (prev + 1) % inspirationalQuotes.length)
        }, 4000)
      }
    }, 80)

    return () => clearInterval(typingInterval)
  }, [currentQuote])

  // Générer des éléments flottants
  useEffect(() => {
    const generateFloatingElements = () => {
      const elements = []
      const symbols = ['❤️', '🤝', '🌍', '✨', '🕊️', '🌟', '💫', '🌈']
      
      for (let i = 0; i < 15; i++) {
        elements.push({
          id: i,
          symbol: symbols[Math.floor(Math.random() * symbols.length)],
          x: Math.random() * 100,
          y: Math.random() * 100,
          duration: 10 + Math.random() * 10,
          delay: Math.random() * 5
        })
      }
      setFloatingElements(elements)
    }

    generateFloatingElements()
  }, [])

  const handleSubmitMessage = (e) => {
    e.preventDefault()
    if (userMessage.trim() && userName.trim()) {
      const newMessage = {
        id: Date.now(),
        text: userMessage,
        author: userName,
        timestamp: "À l'instant",
        likes: 0
      }
      setMessages([newMessage, ...messages])
      setUserMessage("")
      setUserName("")
      setShowForm(false)
    }
  }

  const likeMessage = (messageId) => {
    setMessages(messages.map(msg => 
      msg.id === messageId ? {...msg, likes: msg.likes + 1} : msg
    ))
  }

  return (
    <>
      <Head>
        <title>Mur de Solidarité - Voyage Sans Frontières</title>
      </Head>

      <div className="min-h-screen bg-black relative overflow-hidden">
        {/* Éléments flottants */}
        <div className="floating-elements">
          {floatingElements.map(element => (
            <motion.div
              key={element.id}
              className="floating-symbol"
              initial={{ 
                x: `${element.x}vw`, 
                y: `${element.y}vh`,
                scale: 0,
                opacity: 0
              }}
              animate={{
                y: `${element.y - 100}vh`,
                scale: [0, 1, 1, 0],
                opacity: [0, 0.7, 0.7, 0]
              }}
              transition={{
                duration: element.duration,
                delay: element.delay,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ position: 'absolute' }}
            >
              {element.symbol}
            </motion.div>
          ))}
        </div>

        {/* Toile de connexions */}
        <div className="connection-web">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="connection-line"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${100 + Math.random() * 200}px`,
                transform: `rotate(${Math.random() * 360}deg)`
              }}
              animate={{
                opacity: [0, 0.3, 0],
                scaleX: [0, 1, 0]
              }}
              transition={{
                duration: 4,
                delay: i * 0.3,
                repeat: Infinity,
                ease: "easeInOut"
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
            <h1 className="text-3xl font-cyber neon-glow">Mur de Solidarité</h1>
            <div></div>
          </div>
        </motion.nav>

        {/* Section principale */}
        <div className="flex flex-col lg:flex-row min-h-screen pt-20 pb-20">
          {/* Section citations inspirantes */}
          <div className="lg:w-1/2 p-8 flex flex-col justify-center">
            <motion.div 
              className="quote-section"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <h2 className="text-4xl font-cyber neon-glow mb-12 text-center">
                Messages d'<span className="text-neon-purple">Espoir</span>
              </h2>

              <div className="quote-container">
                <motion.div
                  key={currentQuote}
                  className="quote-card"
                  initial={{ opacity: 0, y: 30, rotateX: -10 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="quote-icon">
                    {inspirationalQuotes[currentQuote].country}
                  </div>
                  
                  <blockquote className="quote-text">
                    "{typingText}"
                    {isTyping && <span className="typing-cursor">|</span>}
                  </blockquote>
                  
                  <div className="quote-author">
                    — {inspirationalQuotes[currentQuote].author}
                  </div>
                  
                  <div className="quote-theme">
                    #{inspirationalQuotes[currentQuote].theme}
                  </div>
                </motion.div>
              </div>

              {/* Navigation des citations */}
              <div className="quote-nav">
                {inspirationalQuotes.map((_, index) => (
                  <button
                    key={index}
                    className={`quote-dot ${currentQuote === index ? 'active' : ''}`}
                    onClick={() => setCurrentQuote(index)}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Section messages communautaires */}
          <div className="lg:w-1/2 p-8">
            <motion.div 
              className="community-section"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-cyber neon-glow">
                  Messages de <span className="text-neon-pink">Solidarité</span>
                </h2>
                <motion.button
                  className="
                    px-6 py-3 
                    bg-gradient-to-r from-neon-blue to-neon-purple 
                    border-2 border-neon-blue 
                    rounded-lg 
                    font-cyber text-white 
                    shadow-lg shadow-neon-blue/20
                    hover:shadow-xl hover:shadow-neon-blue/40
                    transition-all duration-300
                    backdrop-blur-sm
                    relative overflow-hidden
                    group
                    neon-glow
                  "
                  onClick={() => setShowForm(!showForm)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10">+ Ajouter votre message</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-neon-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.button>
              </div>

              {/* Formulaire d'ajout de message */}
              <AnimatePresence>
                {showForm && (
                  <motion.form
                    className="message-form"
                    onSubmit={handleSubmitMessage}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="form-group">
                      <input
                        type="text"
                        placeholder="Votre nom"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="form-input"
                        maxLength={50}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <textarea
                        placeholder="Partagez votre message d'espoir et de solidarité..."
                        value={userMessage}
                        onChange={(e) => setUserMessage(e.target.value)}
                        className="form-textarea"
                        maxLength={200}
                        rows={3}
                        required
                      />
                    </div>
                    <div className="form-actions">
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="cancel-btn"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        className="submit-btn"
                      >
                        Publier
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Liste des messages */}
              <div className="messages-list">
                <AnimatePresence>
                  {messages.map((message, index) => (
                    <motion.div
                      key={message.id}
                      className="message-card"
                      initial={{ opacity: 0, y: 30, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -30, scale: 0.9 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -5, scale: 1.02 }}
                    >
                      <div className="message-content">
                        <p className="message-text">"{message.text}"</p>
                        <div className="message-meta">
                          <span className="message-author">— {message.author}</span>
                          <span className="message-time">{message.timestamp}</span>
                        </div>
                      </div>
                      
                      <div className="message-actions">
                        <motion.button
                          className="like-btn"
                          onClick={() => likeMessage(message.id)}
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.8 }}
                        >
                          ❤️ {message.likes}
                        </motion.button>
                      </div>
                      
                      <div className="message-glow"></div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Section statistiques globales */}
        <motion.div 
          className="stats-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <div className="stats-container">
            <div className="stat-item">
              <div className="stat-number">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1, duration: 2 }}
                >
                  8,000,000,000
                </motion.span>
              </div>
              <div className="stat-label">Humains connectés</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3, duration: 2 }}
                >
                  7,000+
                </motion.span>
              </div>
              <div className="stat-label">Langues parlées</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6, duration: 2 }}
                >
                  195
                </motion.span>
              </div>
              <div className="stat-label">Pays unis</div>
            </div>
            
            <div className="stat-item">
              <div className="stat-number">
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.9, duration: 2 }}
                >
                  1
                </motion.span>
              </div>
              <div className="stat-label">Seule humanité</div>
            </div>
          </div>
        </motion.div>

        <style jsx>{`
          .floating-elements {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 1;
          }

          .floating-symbol {
            font-size: 24px;
            filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.5));
          }

          .connection-web {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 2;
          }

          .connection-line {
            position: absolute;
            height: 1px;
            background: linear-gradient(90deg, 
              transparent, 
              rgba(0, 245, 255, 0.3), 
              transparent);
            transform-origin: left center;
          }

          .quote-section {
            max-width: 600px;
            margin: 0 auto;
          }

          .quote-container {
            perspective: 1000px;
          }

          .quote-card {
            background: linear-gradient(135deg,
              rgba(0, 245, 255, 0.1),
              rgba(191, 0, 255, 0.1));
            border: 2px solid rgba(0, 245, 255, 0.3);
            border-radius: 25px;
            padding: 40px;
            text-align: center;
            position: relative;
            backdrop-filter: blur(20px);
            margin-bottom: 30px;
            box-shadow: 
              0 0 30px rgba(0, 245, 255, 0.2),
              inset 0 0 30px rgba(0, 245, 255, 0.05);
          }

          .quote-icon {
            font-size: 60px;
            margin-bottom: 25px;
            filter: drop-shadow(0 0 15px rgba(0, 245, 255, 0.7));
          }

          .quote-text {
            font-size: 24px;
            line-height: 1.6;
            color: #fff;
            font-style: italic;
            margin-bottom: 25px;
            min-height: 80px;
            text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
          }

          .typing-cursor {
            color: #00f5ff;
            animation: blink 1s infinite;
          }

          @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
          }

          .quote-author {
            font-family: 'Orbitron', monospace;
            color: #bf00ff;
            font-size: 18px;
            margin-bottom: 15px;
            text-shadow: 0 0 10px #bf00ff;
          }

          .quote-theme {
            display: inline-block;
            background: rgba(255, 0, 128, 0.2);
            color: #ff0080;
            padding: 5px 15px;
            border-radius: 20px;
            border: 1px solid rgba(255, 0, 128, 0.3);
            font-size: 14px;
            text-shadow: 0 0 8px #ff0080;
          }

          .quote-nav {
            display: flex;
            justify-content: center;
            gap: 10px;
            margin-top: 20px;
          }

          .quote-dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            border: 2px solid rgba(0, 245, 255, 0.5);
            background: transparent;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .quote-dot:hover {
            border-color: #00f5ff;
            box-shadow: 0 0 10px rgba(0, 245, 255, 0.5);
          }

          .quote-dot.active {
            background: #00f5ff;
            border-color: #00f5ff;
            box-shadow: 0 0 15px rgba(0, 245, 255, 0.7);
          }

          .community-section {
            max-width: 600px;
            margin: 0 auto;
          }

          .add-message-btn {
            background: linear-gradient(45deg, #ff0080, #bf00ff);
            border: 2px solid rgba(255, 0, 128, 0.3);
            color: white;
            padding: 12px 20px;
            border-radius: 25px;
            font-family: 'Orbitron', monospace;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 0 20px rgba(255, 0, 128, 0.3);
          }

          .add-message-btn:hover {
            box-shadow: 0 0 30px rgba(255, 0, 128, 0.5);
            text-shadow: 0 0 10px white;
          }

          .message-form {
            background: rgba(0, 0, 0, 0.3);
            border: 2px solid rgba(0, 245, 255, 0.3);
            border-radius: 15px;
            padding: 25px;
            margin-bottom: 30px;
            backdrop-filter: blur(15px);
          }

          .form-group {
            margin-bottom: 20px;
          }

          .form-input,
          .form-textarea {
            width: 100%;
            background: rgba(255, 255, 255, 0.05);
            border: 2px solid rgba(0, 245, 255, 0.3);
            border-radius: 10px;
            padding: 12px 16px;
            color: white;
            font-family: inherit;
            font-size: 16px;
            transition: all 0.3s ease;
          }

          .form-input:focus,
          .form-textarea:focus {
            outline: none;
            border-color: #00f5ff;
            box-shadow: 0 0 15px rgba(0, 245, 255, 0.3);
            text-shadow: 0 0 5px #00f5ff;
          }

          .form-input::placeholder,
          .form-textarea::placeholder {
            color: rgba(255, 255, 255, 0.5);
          }

          .form-actions {
            display: flex;
            justify-content: flex-end;
            gap: 15px;
          }

          .cancel-btn,
          .submit-btn {
            padding: 10px 20px;
            border-radius: 20px;
            font-family: 'Orbitron', monospace;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .cancel-btn {
            background: transparent;
            border: 2px solid rgba(255, 255, 255, 0.3);
            color: #888;
          }

          .cancel-btn:hover {
            border-color: rgba(255, 255, 255, 0.6);
            color: white;
          }

          .submit-btn {
            background: linear-gradient(45deg, #00f5ff, #bf00ff);
            border: 2px solid rgba(0, 245, 255, 0.3);
            color: white;
            box-shadow: 0 0 15px rgba(0, 245, 255, 0.3);
          }

          .submit-btn:hover {
            box-shadow: 0 0 25px rgba(0, 245, 255, 0.5);
            text-shadow: 0 0 8px white;
          }

          .messages-list {
            max-height: 600px;
            overflow-y: auto;
          }

          .messages-list::-webkit-scrollbar {
            width: 6px;
          }

          .messages-list::-webkit-scrollbar-track {
            background: rgba(255, 255, 255, 0.1);
            border-radius: 3px;
          }

          .messages-list::-webkit-scrollbar-thumb {
            background: #ff0080;
            border-radius: 3px;
          }

          .message-card {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 0, 128, 0.2);
            border-radius: 15px;
            padding: 20px;
            margin-bottom: 15px;
            position: relative;
            overflow: hidden;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .message-card:hover {
            border-color: rgba(255, 0, 128, 0.4);
            box-shadow: 0 5px 20px rgba(255, 0, 128, 0.2);
          }

          .message-content {
            margin-bottom: 15px;
          }

          .message-text {
            color: #fff;
            font-size: 16px;
            line-height: 1.5;
            margin-bottom: 10px;
            font-style: italic;
          }

          .message-meta {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .message-author {
            color: #ff0080;
            font-family: 'Orbitron', monospace;
            font-size: 14px;
            text-shadow: 0 0 8px #ff0080;
          }

          .message-time {
            color: #888;
            font-size: 12px;
          }

          .message-actions {
            display: flex;
            justify-content: flex-end;
          }

          .like-btn {
            background: transparent;
            border: 1px solid rgba(255, 0, 128, 0.3);
            color: #ff0080;
            padding: 6px 12px;
            border-radius: 15px;
            cursor: pointer;
            font-size: 14px;
            transition: all 0.3s ease;
          }

          .like-btn:hover {
            background: rgba(255, 0, 128, 0.1);
            border-color: #ff0080;
            box-shadow: 0 0 10px rgba(255, 0, 128, 0.3);
          }

          .message-glow {
            position: absolute;
            inset: -1px;
            background: linear-gradient(45deg, 
              transparent, 
              rgba(255, 0, 128, 0.1), 
              transparent);
            border-radius: 15px;
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: -1;
          }

          .message-card:hover .message-glow {
            opacity: 1;
          }

          .stats-section {
            padding: 60px 20px;
            background: linear-gradient(135deg,
              rgba(0, 0, 0, 0.8),
              rgba(0, 245, 255, 0.1));
            margin-top: 50px;
          }

          .stats-container {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 40px;
            max-width: 1200px;
            margin: 0 auto;
          }

          .stat-item {
            text-align: center;
            padding: 30px 20px;
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(0, 245, 255, 0.2);
            border-radius: 15px;
            backdrop-filter: blur(10px);
          }

          .stat-number {
            font-family: 'Orbitron', monospace;
            font-size: 36px;
            color: #00f5ff;
            text-shadow: 0 0 20px #00f5ff;
            margin-bottom: 15px;
            font-weight: 700;
          }

          .stat-label {
            color: #888;
            font-size: 16px;
            text-transform: uppercase;
            letter-spacing: 1px;
          }

          @media (max-width: 1024px) {
            .flex-col.lg\\:flex-row {
              flex-direction: column;
            }
            
            .lg\\:w-1\\/2 {
              width: 100%;
            }
            
            .quote-text {
              font-size: 20px;
            }
            
            .stats-container {
              grid-template-columns: repeat(2, 1fr);
              gap: 20px;
            }
            
            .stat-number {
              font-size: 28px;
            }
          }
        `}</style>
      </div>
    </>
  )
}