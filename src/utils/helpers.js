// utils/helpers.js

/**
 * Fonctions utilitaires pour le projet Voyage Sans Frontières
 */

// ================================
// UTILITAIRES DE FORMATAGE
// ================================

/**
 * Formate un nombre avec des séparateurs de milliers
 * @param {number} num - Le nombre à formater
 * @param {string} locale - La locale (défaut: 'fr-FR')
 * @returns {string} - Nombre formaté
 */
export const formatNumber = (num, locale = 'fr-FR') => {
  if (typeof num !== 'number') return '0'
  return new Intl.NumberFormat(locale).format(num)
}

/**
 * Formate une durée en minutes:secondes
 * @param {number} seconds - Durée en secondes
 * @returns {string} - Format mm:ss
 */
export const formatDuration = (seconds) => {
  if (typeof seconds !== 'number' || seconds < 0) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

/**
 * Formate une date relative (il y a X temps)
 * @param {Date|string} date - Date à formater
 * @returns {string} - Date relative
 */
export const formatRelativeTime = (date) => {
  const now = new Date()
  const targetDate = new Date(date)
  const diffInSeconds = Math.floor((now - targetDate) / 1000)
  
  if (diffInSeconds < 60) return 'À l\'instant'
  if (diffInSeconds < 3600) return `Il y a ${Math.floor(diffInSeconds / 60)}min`
  if (diffInSeconds < 86400) return `Il y a ${Math.floor(diffInSeconds / 3600)}h`
  if (diffInSeconds < 2592000) return `Il y a ${Math.floor(diffInSeconds / 86400)}j`
  return `Il y a ${Math.floor(diffInSeconds / 2592000)} mois`
}

// ================================
// UTILITAIRES DE COULEURS
// ================================

/**
 * Convertit une couleur hex en RGB
 * @param {string} hex - Couleur hex (#rrggbb)
 * @returns {object} - {r, g, b}
 */
export const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null
}

/**
 * Convertit RGB en hex
 * @param {number} r - Rouge (0-255)
 * @param {number} g - Vert (0-255)
 * @param {number} b - Bleu (0-255)
 * @returns {string} - Couleur hex
 */
export const rgbToHex = (r, g, b) => {
  const toHex = (n) => {
    const hex = Math.round(n).toString(16)
    return hex.length === 1 ? '0' + hex : hex
  }
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

/**
 * Génère une couleur aléatoire de la palette néon
 * @returns {string} - Couleur hex
 */
export const getRandomNeonColor = () => {
  const neonColors = [
    '#00f5ff', // neon-blue
    '#bf00ff', // neon-purple
    '#ff0080', // neon-pink
    '#00ff80', // neon-green
    '#ffaa00', // neon-orange
    '#00ffff', // neon-cyan
    '#ff6b35'  // neon-coral
  ]
  return neonColors[Math.floor(Math.random() * neonColors.length)]
}

/**
 * Calcule la luminosité d'une couleur
 * @param {string} hex - Couleur hex
 * @returns {number} - Luminosité (0-255)
 */
export const getLuminance = (hex) => {
  const rgb = hexToRgb(hex)
  if (!rgb) return 0
  return (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b)
}

// ================================
// UTILITAIRES D'ANIMATION
// ================================

/**
 * Fonction d'easing personnalisée
 * @param {number} t - Temps normalisé (0-1)
 * @returns {number} - Valeur avec easing
 */
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)
export const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
export const easeOutBounce = (t) => {
  if (t < 1 / 2.75) return 7.5625 * t * t
  if (t < 2 / 2.75) return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75
  if (t < 2.5 / 2.75) return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375
  return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375
}

/**
 * Interpolation linéaire
 * @param {number} start - Valeur de début
 * @param {number} end - Valeur de fin
 * @param {number} t - Facteur d'interpolation (0-1)
 * @returns {number} - Valeur interpolée
 */
export const lerp = (start, end, t) => {
  return start + (end - start) * Math.max(0, Math.min(1, t))
}

/**
 * Animation de compteur
 * @param {number} target - Valeur cible
 * @param {number} duration - Durée en ms
 * @param {function} callback - Fonction appelée à chaque frame
 * @param {function} easing - Fonction d'easing
 * @returns {function} - Fonction d'arrêt de l'animation
 */
export const animateCounter = (target, duration, callback, easing = easeOutCubic) => {
  let startTime = null
  let animationId = null

  const animate = (currentTime) => {
    if (startTime === null) startTime = currentTime
    const progress = Math.min((currentTime - startTime) / duration, 1)
    const easedProgress = easing(progress)
    const currentValue = Math.floor(target * easedProgress)
    
    callback(currentValue)
    
    if (progress < 1) {
      animationId = requestAnimationFrame(animate)
    } else {
      callback(target) // S'assurer que la valeur finale est exacte
    }
  }

  animationId = requestAnimationFrame(animate)
  
  return () => {
    if (animationId) {
      cancelAnimationFrame(animationId)
    }
  }
}

// ================================
// UTILITAIRES DOM ET ÉVÉNEMENTS
// ================================

/**
 * Débounce une fonction
 * @param {function} func - Fonction à débouncer
 * @param {number} wait - Délai en ms
 * @returns {function} - Fonction debouncée
 */
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * Throttle une fonction
 * @param {function} func - Fonction à throttler
 * @param {number} limit - Limite en ms
 * @returns {function} - Fonction throttlée
 */
export const throttle = (func, limit) => {
  let inThrottle
  return function executedFunction(...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

/**
 * Vérifie si un élément est visible dans le viewport
 * @param {HTMLElement} element - Élément à vérifier
 * @param {number} threshold - Seuil de visibilité (0-1)
 * @returns {boolean} - True si visible
 */
export const isInViewport = (element, threshold = 0.1) => {
  if (!element) return false
  const rect = element.getBoundingClientRect()
  const windowHeight = window.innerHeight || document.documentElement.clientHeight
  const windowWidth = window.innerWidth || document.documentElement.clientWidth
  
  const vertInView = rect.top <= windowHeight && (rect.top + rect.height) >= 0
  const horInView = rect.left <= windowWidth && (rect.left + rect.width) >= 0
  
  return vertInView && horInView
}

/**
 * Scroll fluide vers un élément
 * @param {string|HTMLElement} target - Sélecteur ou élément cible
 * @param {number} offset - Décalage en px
 * @param {number} duration - Durée en ms
 */
export const smoothScrollTo = (target, offset = 0, duration = 800) => {
  const element = typeof target === 'string' ? document.querySelector(target) : target
  if (!element) return

  const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset
  const startPosition = window.pageYOffset
  const distance = targetPosition - startPosition
  let startTime = null

  const animation = (currentTime) => {
    if (startTime === null) startTime = currentTime
    const timeElapsed = currentTime - startTime
    const progress = Math.min(timeElapsed / duration, 1)
    const ease = easeInOutCubic(progress)
    
    window.scrollTo(0, startPosition + distance * ease)
    
    if (progress < 1) {
      requestAnimationFrame(animation)
    }
  }

  requestAnimationFrame(animation)
}

// ================================
// UTILITAIRES DE VALIDATION
// ================================

/**
 * Valide une adresse email
 * @param {string} email - Email à valider
 * @returns {boolean} - True si valide
 */
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

/**
 * Nettoie et valide du texte
 * @param {string} text - Texte à nettoyer
 * @param {number} maxLength - Longueur max
 * @returns {string} - Texte nettoyé
 */
export const sanitizeText = (text, maxLength = 1000) => {
  if (typeof text !== 'string') return ''
  return text
    .trim()
    .replace(/[<>]/g, '') // Supprimer les balises HTML basiques
    .substring(0, maxLength)
}

/**
 * Génère un ID unique
 * @param {string} prefix - Préfixe optionnel
 * @returns {string} - ID unique
 */
export const generateId = (prefix = 'id') => {
  const timestamp = Date.now().toString(36)
  const randomNum = Math.random().toString(36).substring(2)
  return `${prefix}_${timestamp}_${randomNum}`
}

// ================================
// UTILITAIRES GÉOMÉTRIQUES
// ================================

/**
 * Calcule la distance entre deux points
 * @param {object} point1 - {x, y}
 * @param {object} point2 - {x, y}
 * @returns {number} - Distance
 */
export const getDistance = (point1, point2) => {
  const dx = point2.x - point1.x
  const dy = point2.y - point1.y
  return Math.sqrt(dx * dx + dy * dy)
}

/**
 * Calcule l'angle entre deux points
 * @param {object} point1 - {x, y}
 * @param {object} point2 - {x, y}
 * @returns {number} - Angle en radians
 */
export const getAngle = (point1, point2) => {
  const dx = point2.x - point1.x
  const dy = point2.y - point1.y
  return Math.atan2(dy, dx)
}

/**
 * Convertit des degrés en radians
 * @param {number} degrees - Degrés
 * @returns {number} - Radians
 */
export const degreesToRadians = (degrees) => degrees * (Math.PI / 180)

/**
 * Convertit des radians en degrés
 * @param {number} radians - Radians
 * @returns {number} - Degrés
 */
export const radiansToDegrees = (radians) => radians * (180 / Math.PI)

// ================================
// UTILITAIRES DE STOCKAGE
// ================================

/**
 * Sauvegarde des données dans localStorage avec gestion d'erreurs
 * @param {string} key - Clé de stockage
 * @param {any} value - Valeur à stocker
 * @returns {boolean} - True si succès
 */
export const saveToLocalStorage = (key, value) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    }
  } catch (error) {
    console.warn('Erreur localStorage:', error)
  }
  return false
}

/**
 * Récupère des données depuis localStorage
 * @param {string} key - Clé de stockage
 * @param {any} defaultValue - Valeur par défaut
 * @returns {any} - Données récupérées
 */
export const getFromLocalStorage = (key, defaultValue = null) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    }
  } catch (error) {
    console.warn('Erreur localStorage:', error)
  }
  return defaultValue
}

/**
 * Supprime une clé du localStorage
 * @param {string} key - Clé à supprimer
 * @returns {boolean} - True si succès
 */
export const removeFromLocalStorage = (key) => {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem(key)
      return true
    }
  } catch (error) {
    console.warn('Erreur localStorage:', error)
  }
  return false
}

// ================================
// UTILITAIRES DE PERFORMANCE
// ================================

/**
 * Mesure le temps d'exécution d'une fonction
 * @param {function} func - Fonction à mesurer
 * @param {string} label - Label pour le log
 * @returns {any} - Résultat de la fonction
 */
export const measurePerformance = async (func, label = 'Performance') => {
  const start = performance.now()
  const result = await func()
  const end = performance.now()
  console.log(`${label}: ${(end - start).toFixed(2)}ms`)
  return result
}

/**
 * Lazy loading d'images
 * @param {HTMLImageElement} img - Élément image
 * @param {string} src - URL de l'image
 * @param {string} placeholder - Image placeholder
 */
export const lazyLoadImage = (img, src, placeholder = '') => {
  if (placeholder) img.src = placeholder
  
  const imageLoader = new Image()
  imageLoader.onload = () => {
    img.src = src
    img.classList.add('loaded')
  }
  imageLoader.src = src
}

// ================================
// UTILITAIRES SPÉCIFIQUES AU PROJET
// ================================

/**
 * Génère un message de salutation selon la langue
 * @param {string} languageCode - Code langue (fr, en, es, etc.)
 * @returns {string} - Message de salutation
 */
export const getGreeting = (languageCode = 'fr') => {
  const greetings = {
    fr: 'Bonjour !',
    en: 'Hello!',
    es: 'Hola!',
    de: 'Hallo!',
    it: 'Ciao!',
    pt: 'Olá!',
    ru: 'Привет!',
    ja: 'こんにちは!',
    ko: '안녕하세요!',
    ar: 'مرحبا!',
    hi: 'नमस्ते!'
  }
  return greetings[languageCode] || greetings.fr
}

/**
 * Calcule le score de diversité culturelle
 * @param {Array} cultures - Liste des cultures
 * @returns {number} - Score de diversité (0-100)
 */
export const calculateDiversityScore = (cultures) => {
  if (!cultures || cultures.length === 0) return 0
  
  const continents = new Set(cultures.map(c => c.continent))
  const languages = new Set(cultures.map(c => c.language))
  const uniqueTraits = continents.size + languages.size
  
  return Math.min(100, Math.round((uniqueTraits / 20) * 100))
}

/**
 * Formate les statistiques d'humanité
 * @param {number} value - Valeur numérique
 * @returns {string} - Valeur formatée avec unité
 */
export const formatHumanityStats = (value) => {
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(1)}B`
  }
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1)}M`
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(0)}K`
  }
  return value.toLocaleString()
}

// Export de toutes les fonctions utilitaires
export default {
  // Formatage
  formatNumber,
  formatDuration,
  formatRelativeTime,
  
  // Couleurs
  hexToRgb,
  rgbToHex,
  getRandomNeonColor,
  getLuminance,
  
  // Animation
  easeOutCubic,
  easeInOutCubic,
  easeOutBounce,
  lerp,
  animateCounter,
  
  // DOM
  debounce,
  throttle,
  isInViewport,
  smoothScrollTo,
  
  // Validation
  validateEmail,
  sanitizeText,
  generateId,
  
  // Géométrie
  getDistance,
  getAngle,
  degreesToRadians,
  radiansToDegrees,
  
  // Stockage
  saveToLocalStorage,
  getFromLocalStorage,
  removeFromLocalStorage,
  
  // Performance
  measurePerformance,
  lazyLoadImage,
  
  // Projet spécifique
  getGreeting,
  calculateDiversityScore,
  formatHumanityStats
}