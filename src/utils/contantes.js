// utils/constants.js

// Configuration du site
export const SITE_CONFIG = {
  name: 'Voyage Sans Frontières',
  shortName: 'VSF',
  tagline: 'Un monde connecté au-delà des barrières',
  description: 'Un projet IAI WebJam 2025 célébrant la diversité culturelle mondiale et l\'unité de l\'humanité',
  author: 'IAI WebJam 2025',
  version: '1.0.0',
  
  // URLs
  url: process.env.NODE_ENV === 'production' 
    ? 'https://your-username.github.io/voyage-sans-frontieres'
    : 'http://localhost:3000',
  
  // Réseaux sociaux et contact
  social: {
    github: 'https://github.com/your-username/voyage-sans-frontieres',
    email: 'contact@iai-webjam.com',
    website: 'https://iai.com'
  },
  
  // SEO
  keywords: [
    'IAI', 'WebJam', '2025', 'diversité culturelle', 'voyage', 'frontières',
    'humanité', 'cultures', 'musique mondiale', 'solidarité', 'futur'
  ],
  ogImage: '/images/og-image.jpg',
  twitterImage: '/images/twitter-image.jpg'
}

// Couleurs du thème cyber
export const COLORS = {
  // Couleurs néon principales
  neonBlue: '#00f5ff',
  neonPurple: '#bf00ff', 
  neonPink: '#ff0080',
  neonGreen: '#00ff80',
  neonOrange: '#ffaa00',
  neonCyan: '#00ffff',
  neonMagenta: '#ff00ff',
  neonLime: '#00ff00',
  neonCoral: '#ff6b35',
  
  // Couleurs sombres cyber
  cyberDark: '#0a0a0a',
  cyberGray: '#1a1a1a',
  cyberLight: '#2a2a2a',
  
  // Dégradés prédéfinis
  gradients: {
    primary: 'linear-gradient(45deg, #00f5ff, #bf00ff)',
    secondary: 'linear-gradient(45deg, #bf00ff, #ff0080)',
    tertiary: 'linear-gradient(45deg, #00ff80, #ffaa00)',
    rainbow: 'linear-gradient(45deg, #00f5ff, #bf00ff, #ff0080, #ffaa00, #00ff80)',
    sunset: 'linear-gradient(135deg, #ff6b35, #ffaa00, #ff0080)',
    ocean: 'linear-gradient(135deg, #00f5ff, #0080ff, #8040ff)'
  }
}

// Points de rupture responsive
export const BREAKPOINTS = {
  xs: '475px',
  sm: '640px', 
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
  '3xl': '1600px',
  '4xl': '2000px'
}

// Configuration des animations
export const ANIMATION_CONFIG = {
  // Durées standard
  durations: {
    fast: 200,
    normal: 300,
    slow: 500,
    slower: 800,
    slowest: 1200
  },
  
  // Timing functions (easing)
  easings: {
    easeOutCubic: 'cubic-bezier(0.33, 1, 0.68, 1)',
    easeInOutCubic: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    easeOutQuart: 'cubic-bezier(0.25, 1, 0.5, 1)',
    easeInOutQuart: 'cubic-bezier(0.76, 0, 0.24, 1)',
    easeOutExpo: 'cubic-bezier(0.19, 1, 0.22, 1)',
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
  },
  
  // Délais pour les animations en cascade
  staggerDelay: 0.1,
  
  // Configuration Framer Motion
  variants: {
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 }
    },
    slideUp: {
      hidden: { opacity: 0, y: 30 },
      visible: { opacity: 1, y: 0 }
    },
    slideDown: {
      hidden: { opacity: 0, y: -30 },
      visible: { opacity: 1, y: 0 }
    },
    slideLeft: {
      hidden: { opacity: 0, x: 30 },
      visible: { opacity: 1, x: 0 }
    },
    slideRight: {
      hidden: { opacity: 0, x: -30 },
      visible: { opacity: 1, x: 0 }
    },
    scaleIn: {
      hidden: { opacity: 0, scale: 0.8 },
      visible: { opacity: 1, scale: 1 }
    },
    rotateIn: {
      hidden: { opacity: 0, rotate: -10 },
      visible: { opacity: 1, rotate: 0 }
    }
  }
}

// Configuration des médias
export const MEDIA_CONFIG = {
  // Formats d'images supportés
  imageFormats: ['jpg', 'jpeg', 'png', 'webp', 'avif', 'svg'],
  
  // Formats audio supportés
  audioFormats: ['mp3', 'wav', 'ogg', 'aac'],
  
  // Formats vidéo supportés
  videoFormats: ['mp4', 'webm', 'ogg'],
  
  // Tailles d'images optimales
  imageSizes: {
    thumbnail: 150,
    small: 300,
    medium: 600,
    large: 1200,
    xlarge: 1920
  },
  
  // Qualité des images
  imageQuality: {
    low: 60,
    medium: 80,
    high: 90,
    maximum: 95
  }
}

// Configuration des fonctionnalités
export const FEATURES = {
  // Composants 3D
  enable3D: true,
  enableParticles: true,
  enableGlobe: true,
  
  // Audio
  enableAudio: true,
  enableMusicPlayer: true,
  enableSoundEffects: false,
  
  // Animations
  enableAnimations: true,
  enableTransitions: true,
  enableHoverEffects: true,
  
  // PWA
  enablePWA: true,
  enableOfflineMode: false,
  enableNotifications: false,
  
  // Analytics
  enableAnalytics: false,
  enableErrorTracking: false,
  
  // Accessibilité
  enableA11y: true,
  enableKeyboardNavigation: true,
  enableScreenReader: true,
  enableReducedMotion: true
}

// Configuration des performances
export const PERFORMANCE_CONFIG = {
  // Lazy loading
  enableLazyLoading: true,
  lazyLoadingThreshold: 0.1,
  
  // Preloading
  preloadCriticalImages: true,
  preloadFonts: true,
  
  // Bundle optimization
  enableCodeSplitting: true,
  enableTreeShaking: true,
  
  // Caching
  enableServiceWorker: false,
  cacheStrategy: 'networkFirst',
  
  // Compression
  enableGzip: true,
  enableBrotli: true
}

// Messages et textes
export const MESSAGES = {
  // Messages d'erreur
  errors: {
    generic: 'Une erreur inattendue s\'est produite',
    network: 'Erreur de connexion réseau',
    notFound: 'Contenu introuvable', 
    loadingFailed: 'Échec du chargement',
    audioNotSupported: 'Format audio non supporté',
    browserNotSupported: 'Navigateur non supporté'
  },
  
  // Messages de chargement
  loading: {
    default: 'Chargement...',
    audio: 'Chargement de l\'audio...',
    images: 'Chargement des images...',
    content: 'Chargement du contenu...',
    page: 'Chargement de la page...'
  },
  
  // Messages de succès
  success: {
    saved: 'Enregistré avec succès',
    sent: 'Message envoyé',
    loaded: 'Chargement terminé',
    copied: 'Copié dans le presse-papier'
  },
  
  // Accessibilité
  a11y: {
    skipToContent: 'Aller au contenu principal',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    playAudio: 'Lire l\'audio',
    pauseAudio: 'Mettre en pause',
    nextTrack: 'Morceau suivant',
    previousTrack: 'Morceau précédent'
  }
}

// Configuration des analytics
export const ANALYTICS_CONFIG = {
  // Google Analytics
  googleAnalyticsId: process.env.NEXT_PUBLIC_GA_ID || '',
  
  // Événements à tracker
  events: {
    pageView: 'page_view',
    interaction: 'interaction',
    audio: 'audio_interaction',
    navigation: 'navigation',
    error: 'error'
  }
}

// Configuration de l'API (si nécessaire)
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  retries: 3,
  
  endpoints: {
    contact: '/contact',
    feedback: '/feedback',
    analytics: '/analytics'
  }
}

// Métadonnées des pages
export const PAGE_METADATA = {
  home: {
    title: 'Accueil',
    description: 'Explorez un monde connecté au-delà des barrières avec notre globe interactif',
    path: '/'
  },
  carte: {
    title: 'Carte Interactive',
    description: 'Découvrez les cultures du monde entier sur notre carte interactive holographique',
    path: '/carte'
  },
  cultures: {
    title: 'Cultures & Diversité',
    description: 'Célébrez la richesse culturelle mondiale : langues, musiques, plats et arts',
    path: '/cultures'
  },
  playlist: {
    title: 'Playlist Mondiale',
    description: 'Écoutez les sons du monde avec notre lecteur musical futuriste',
    path: '/playlist'
  },
  solidarite: {
    title: 'Mur de Solidarité',
    description: 'Partagez vos messages d\'espoir et découvrez les citations inspirantes',
    path: '/solidarite'
  },
  futur: {
    title: 'Futur & Vision',
    description: 'Explorez notre timeline du futur et les visions d\'un monde sans frontières',
    path: '/futur'
  }
}

// Configuration du stockage local
export const STORAGE_KEYS = {
  theme: 'vsf_theme',
  language: 'vsf_language',
  audioVolume: 'vsf_audio_volume',
  preferences: 'vsf_preferences',
  visitCount: 'vsf_visit_count',
  lastVisit: 'vsf_last_visit'
}

// Configuration des langues
export const LANGUAGES = {
  fr: {
    code: 'fr',
    name: 'Français',
    flag: '🇫🇷',
    direction: 'ltr'
  },
  en: {
    code: 'en', 
    name: 'English',
    flag: '🇺🇸',
    direction: 'ltr'
  },
  es: {
    code: 'es',
    name: 'Español', 
    flag: '🇪🇸',
    direction: 'ltr'
  }
}

// Valeurs par défaut
export const DEFAULTS = {
  language: 'fr',
  theme: 'dark',
  audioVolume: 75,
  animationSpeed: 1,
  particleCount: 50,
  autoPlay: false
}

// Limites et validations
export const LIMITS = {
  maxFileSize: 10 * 1024 * 1024, // 10MB
  maxMessageLength: 500,
  maxNameLength: 100,
  minPasswordLength: 8,
  maxPlaylistSize: 100,
  maxSearchResults: 50
}

// Export par défaut de toutes les constantes
export default {
  SITE_CONFIG,
  COLORS,
  BREAKPOINTS,
  ANIMATION_CONFIG,
  MEDIA_CONFIG,
  FEATURES,
  PERFORMANCE_CONFIG,
  MESSAGES,
  ANALYTICS_CONFIG,
  API_CONFIG,
  PAGE_METADATA,
  STORAGE_KEYS,
  LANGUAGES,
  DEFAULTS,
  LIMITS
}