// components/Sections/TimelineSection.jsx
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

const TimelineEvent = ({ 
  event, 
  index, 
  isSelected, 
  onClick, 
  orientation = "horizontal" 
}) => {
  const [isHovered, setIsHovered] = useState(false)
  
  const eventColors = {
    past: "#666",
    present: "#00f5ff", 
    future: "#bf00ff"
  }

  const periodIcons = {
    past: "📜",
    present: "⚡",
    future: "🚀"
  }

  return (
    <motion.div
      className={`timeline-event ${orientation} ${isSelected ? 'selected' : ''}`}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{ scale: 1.1, y: -10 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
    >
      {/* Point de la timeline */}
      <div 
        className="event-dot"
        style={{ 
          '--event-color': eventColors[event.period],
          boxShadow: isSelected || isHovered ? 
            `0 0 30px ${eventColors[event.period]}` : 
            `0 0 15px ${eventColors[event.period]}`
        }}
      >
        <span className="event-icon">{event.icon}</span>
        <div className="pulse-ring"></div>
      </div>

      {/* Contenu de l'événement */}
      <div className="event-content">
        <div 
          className="event-year"
          style={{ 
            color: eventColors[event.period],
            textShadow: `0 0 10px ${eventColors[event.period]}`
          }}
        >
          {event.year}
        </div>
        <div className="event-title">{event.title}</div>
        <div className="event-period">
          {periodIcons[event.period]} {event.period.toUpperCase()}
        </div>
      </div>

      {/* Effet de connexion */}
      <div 
        className="connection-line"
        style={{ backgroundColor: eventColors[event.period] }}
      />

      <style jsx>{`
        .timeline-event {
          position: relative;
          cursor: pointer;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 200px;
        }

        .timeline-event.horizontal {
          flex-direction: column;
        }

        .event-dot {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: var(--event-color);
          border: 3px solid rgba(255, 255, 255, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          transition: all 0.3s ease;
          z-index: 10;
        }

        .event-icon {
          font-size: 32px;
          filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.8));
        }

        .pulse-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          border: 2px solid var(--event-color);
          border-radius: 50%;
          animation: pulse-ring 2s ease-out infinite;
          opacity: 0.6;
        }

        @keyframes pulse-ring {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.8);
            opacity: 0;
          }
        }

        .event-content {
          text-align: center;
          margin-top: 20px;
          color: white;
        }

        .event-year {
          font-family: 'Orbitron', monospace;
          font-size: 18px;
          font-weight: bold;
          margin-bottom: 8px;
        }

        .event-title {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 8px;
          max-width: 160px;
          line-height: 1.3;
        }

        .event-period {
          font-size: 12px;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .connection-line {
          position: absolute;
          top: 40px;
          right: -50px;
          width: 100px;
          height: 2px;
          opacity: 0.3;
          z-index: 1;
        }

        .timeline-event:last-child .connection-line {
          display: none;
        }

        .timeline-event.selected .event-dot {
          transform: scale(1.2);
          border-color: rgba(255, 255, 255, 0.8);
        }

        @media (max-width: 768px) {
          .timeline-event {
            min-width: 150px;
            padding: 15px;
          }

          .event-dot {
            width: 60px;
            height: 60px;
          }

          .event-icon {
            font-size: 24px;
          }

          .connection-line {
            display: none;
          }
        }
      `}</style>
    </motion.div>
  )
}

const EventDetail = ({ event }) => {
  if (!event) return null

  const periodColors = {
    past: "#666",
    present: "#00f5ff",
    future: "#bf00ff"
  }

  return (
    <motion.div
      key={event.id}
      className="event-detail"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.9 }}
      transition={{ duration: 0.5, type: "spring", damping: 20 }}
    >
      <div 
        className="detail-card"
        style={{ borderColor: `${periodColors[event.period]}50` }}
      >
        <div className="detail-header">
          <div 
            className="detail-icon"
            style={{ filter: `drop-shadow(0 0 15px ${periodColors[event.period]})` }}
          >
            {event.icon}
          </div>
          <div>
            <h3 
              className="detail-title"
              style={{ 
                color: periodColors[event.period],
                textShadow: `0 0 15px ${periodColors[event.period]}`
              }}
            >
              {event.title}
            </h3>
            <p 
              className="detail-year"
              style={{ color: periodColors[event.period] }}
            >
              {event.year} - {event.period.toUpperCase()}
            </p>
          </div>
        </div>

        <p className="detail-description">{event.description}</p>
        
        <div className="detail-impact">
          <strong>Impact :</strong> {event.impact}
        </div>

        {/* Barre de progression pour les événements futurs */}
        {event.period === 'future' && event.progress && (
          <div className="progress-section">
            <div className="progress-label">
              Probabilité de réalisation : {event.progress}%
            </div>
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                style={{ backgroundColor: periodColors[event.period] }}
                initial={{ width: 0 }}
                animate={{ width: `${event.progress}%` }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .event-detail {
          max-width: 800px;
          margin: 0 auto;
        }

        .detail-card {
          background: linear-gradient(135deg, 
            rgba(0, 0, 0, 0.8), 
            rgba(26, 26, 26, 0.8));
          backdrop-filter: blur(20px);
          border: 2px solid;
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
        }

        .detail-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 20px;
        }

        .detail-icon {
          font-size: 60px;
        }

        .detail-title {
          font-family: 'Orbitron', monospace;
          font-size: 28px;
          margin: 0 0 8px;
        }

        .detail-year {
          font-size: 16px;
          margin: 0;
          opacity: 0.8;
        }

        .detail-description {
          color: white;
          font-size: 18px;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .detail-impact {
          background: rgba(0, 245, 255, 0.1);
          padding: 15px;
          border-radius: 10px;
          border: 1px solid rgba(0, 245, 255, 0.3);
          color: #00f5ff;
          font-size: 16px;
        }

        .progress-section {
          margin-top: 20px;
        }

        .progress-label {
          color: white;
          font-size: 14px;
          margin-bottom: 8px;
          font-family: 'Orbitron', monospace;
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
        }

        @media (max-width: 768px) {
          .detail-header {
            flex-direction: column;
            text-align: center;
          }

          .detail-title {
            font-size: 24px;
          }

          .detail-icon {
            font-size: 48px;
          }
        }
      `}</style>
    </motion.div>
  )
}

const TimelineSection = ({ 
  title = "Voyage dans le Temps",
  subtitle = "De l'histoire vers l'avenir",
  events = [],
  initialSelectedId = null,
  className = ""
}) => {
  const [selectedEvent, setSelectedEvent] = useState(
    initialSelectedId || (events.length > 0 ? events[0].id : null)
  )
  const timelineRef = useRef(null)

  // Ligne de temps principale
  const timelineLineVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 0.6,
      transition: {
        pathLength: { duration: 2, ease: "easeInOut" },
        opacity: { duration: 0.5 }
      }
    }
  }

  const selectedEventData = events.find(event => event.id === selectedEvent)

  return (
    <section className={`timeline-section py-20 px-8 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-cyber neon-glow mb-6">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
        </motion.div>

        {/* Timeline horizontale */}
        <div className="timeline-container mb-16" ref={timelineRef}>
          <div className="timeline-line-container">
            <svg className="timeline-svg">
              <motion.path
                d="M 50 50 Q 200 30 350 50 Q 500 70 650 50 Q 800 30 950 50"
                stroke="url(#timelineGradient)"
                strokeWidth="3"
                fill="none"
                variants={timelineLineVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              />
              <defs>
                <linearGradient id="timelineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#666" />
                  <stop offset="50%" stopColor="#00f5ff" />
                  <stop offset="100%" stopColor="#bf00ff" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Événements */}
          <div className="timeline-events">
            {events.map((event, index) => (
              <TimelineEvent
                key={event.id}
                event={event}
                index={index}
                isSelected={selectedEvent === event.id}
                onClick={() => setSelectedEvent(event.id)}
              />
            ))}
          </div>
        </div>

        {/* Détail de l'événement sélectionné */}
        <AnimatePresence mode="wait">
          {selectedEventData && (
            <EventDetail event={selectedEventData} />
          )}
        </AnimatePresence>
      </div>

      <style jsx>{`
        .timeline-container {
          position: relative;
          max-width: 1200px;
          margin: 0 auto;
        }

        .timeline-line-container {
          position: absolute;
          top: 40px;
          left: 0;
          right: 0;
          height: 100px;
          z-index: 1;
        }

        .timeline-svg {
          width: 100%;
          height: 100%;
        }

        .timeline-events {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          position: relative;
          z-index: 2;
          overflow-x: auto;
          padding: 20px 0;
        }

        @media (max-width: 768px) {
          .timeline-events {
            flex-direction: column;
            align-items: center;
            gap: 40px;
          }

          .timeline-line-container {
            display: none;
          }
        }
      `}</style>
    </section>
  )
}

export default TimelineSection