// pages/_app.js
import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/router'
import Head from 'next/head'

// Import des styles globaux
import '../styles/globals.css'
import '../styles/cyber-theme.css'

// Import des composants de layout
import { Footer } from '../components'

export default function MyApp({ Component, pageProps }) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const handleStart = () => setIsLoading(true)
    const handleComplete = () => setIsLoading(false)

    router.events.on('routeChangeStart', handleStart)
    router.events.on('routeChangeComplete', handleComplete)
    router.events.on('routeChangeError', handleComplete)

    return () => {
      router.events.off('routeChangeStart', handleStart)
      router.events.off('routeChangeComplete', handleComplete)
      router.events.off('routeChangeError', handleComplete)
    }
  }, [router])

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <AnimatePresence mode="wait">
          <div className="flex-1">
            <Component {...pageProps} key={router.asPath} />
          </div>
        </AnimatePresence>
        <Footer />
      </div>
    </>
  )
}