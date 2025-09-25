// components/Layout/Footer.jsx
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-black/40 backdrop-blur-lg border-t border-neon-blue/20 py-12 mt-20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-cyber neon-glow mb-4">
              Voyage Sans Frontières
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Un projet IAI WebJam 2025 célébrant la diversité culturelle 
              et l'unité de l'humanité.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-cyber text-neon-purple mb-4">
              Navigation
            </h4>
            <div className="space-y-2">
              <Link href="/carte" className="block text-gray-300 hover:text-neon-blue transition-colors">
                Carte Interactive
              </Link>
              <Link href="/culture" className="block text-gray-300 hover:text-neon-blue transition-colors">
                Cultures & Diversité
              </Link>
              <Link href="/playlist" className="block text-gray-300 hover:text-neon-blue transition-colors">
                Playlist Mondiale
              </Link>
              <Link href="/solidarite" className="block text-gray-300 hover:text-neon-blue transition-colors">
                Mur de Solidarité
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-cyber text-neon-pink mb-4">
              Contact
            </h4>
            <div className="space-y-2 text-gray-300">
              <p>Institut Africain d'Informatique</p>
              <p>WebJam 2025</p>
              <p className="text-neon-blue">#CodeTaCreativite</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2025 IAI WebJam - Voyage Sans Frontières. 
            <span className="text-neon-blue"> Made with ❤️ for humanity</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer