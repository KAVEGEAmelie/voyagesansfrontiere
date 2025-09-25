// pages/404.js
import { motion } from 'framer-motion'
import Link from 'next/link'
import Head from 'next/head'
import { GlowButton } from '../components'

export default function Custom404() {
  return (
    <>
      <Head>
        <title>404 - Page Introuvable | Voyage Sans Frontières</title>
      </Head>
      
      <div className="min-h-screen flex items-center justify-center px-8">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="text-9xl font-cyber neon-glow mb-4">404</div>
            <h1 className="text-4xl font-cyber text-neon-purple mb-6">
              Page Introuvable
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Cette page semble avoir disparu dans l'espace-temps cyber. 
              Retournons ensemble vers les territoires connus !
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link href="/">
              <GlowButton size="lg">
                Retour à l'Accueil
              </GlowButton>
            </Link>
          </motion.div>
        </div>
      </div>
    </>
  )
}
