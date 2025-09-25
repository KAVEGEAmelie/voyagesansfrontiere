// components/index.js
// Export des composants Layout
export { Navigation, Footer, PageTransition } from './Layout/Navigation'

// Export des composants UI
export { LoadingSpinner, GlowButton, ParticleBackground } from './UI/LoadingSpinner' 
export { default as Modal, ConfirmModal, InfoModal, useModal } from './UI/Modal'

// Export des composants 3D
export { default as Globe3D } from './3D/Globe3D'
export { default as ParticleSystem } from './3D/ParticleSystem'

// Export des sections
export { default as HeroSection } from './Sections/HeroSection'
export { default as StatsSection } from './Sections/StatsSection'
export { default as TimelineSection } from './Sections/TimelineSection'