// pages/_document.js
import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="fr">
      <Head>
        {/* Meta tags critiques */}
        <meta httpEquiv="x-ua-compatible" content="ie=edge" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        
        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="application-name" content="Voyage Sans Frontières" />
        <meta name="apple-mobile-web-app-title" content="Voyage Sans Frontières" />
        
        {/* Icônes et favicons */}
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#00f5ff" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        
        {/* Preconnect aux domaines externes critiques */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        
        {/* Polices critiques avec preload */}
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&display=swap"
          as="style"
          onLoad="this.onload=null;this.rel='stylesheet'"
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&display=swap"
          />
        </noscript>
        
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Exo+2:wght@300;400;500;600&display=swap"
          as="style"
          onLoad="this.onload=null;this.rel='stylesheet'"
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Exo+2:wght@300;400;500;600&display=swap"
          />
        </noscript>
        
        {/* Meta tags pour les moteurs de recherche */}
        <meta name="robots" content="index,follow" />
        <meta name="googlebot" content="index,follow" />
        <link rel="canonical" href="https://your-username.github.io/voyage-sans-frontieres" />
        
        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Voyage Sans Frontières",
              "description": "Un monde connecté au-delà des barrières - IAI WebJam 2025",
              "url": "https://your-username.github.io/voyage-sans-frontieres",
              "author": {
                "@type": "Organization",
                "name": "IAI WebJam 2025"
              },
              "publisher": {
                "@type": "Organization",
                "name": "IAI WebJam 2025"
              },
              "inLanguage": "fr-FR",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://your-username.github.io/voyage-sans-frontieres/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
        
        {/* Optimisations critiques pour éviter le flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Optimisation critique pour éviter le flash de contenu
              (function() {
                try {
                  // Définir le mode sombre par défaut
                  document.documentElement.style.setProperty('--initial-color-mode', 'dark');
                  document.documentElement.classList.add('dark');
                  
                  // Précharger les variables CSS critiques
                  document.documentElement.style.setProperty('--neon-blue', '#00f5ff');
                  document.documentElement.style.setProperty('--neon-purple', '#bf00ff');
                  document.documentElement.style.setProperty('--neon-pink', '#ff0080');
                  document.documentElement.style.setProperty('--cyber-dark', '#0a0a0a');
                  
                  // Optimisation pour les animations
                  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    document.documentElement.style.setProperty('--animation-duration', '0.01ms');
                  }
                } catch (e) {
                  console.warn('Erreur initialisation:', e);
                }
              })();
            `,
          }}
        />
        
        {/* Service Worker registration (optionnel) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js')
                    .then(function(registration) {
                      console.log('SW registered: ', registration);
                    })
                    .catch(function(registrationError) {
                      console.log('SW registration failed: ', registrationError);
                    });
                });
              }
            `,
          }}
        />
      </Head>
      
      <body className="bg-black text-white overflow-x-hidden antialiased">
        {/* Fallback pour les navigateurs sans JavaScript */}
        <noscript>
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: '#000',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            fontFamily: 'Arial, sans-serif',
            textAlign: 'center',
            padding: '20px',
            zIndex: 9999
          }}>
            <h1 style={{ color: '#00f5ff', marginBottom: '20px' }}>
              Voyage Sans Frontières
            </h1>
            <p style={{ marginBottom: '20px' }}>
              JavaScript est requis pour utiliser cette application.
            </p>
            <p>
              Veuillez activer JavaScript dans votre navigateur pour continuer.
            </p>
          </div>
        </noscript>
        
        {/* Contenu principal */}
        <Main />
        
        {/* Scripts Next.js */}
        <NextScript />
        
        {/* Script d'analytics et monitoring (optionnel) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Console log de bienvenue pour les développeurs
              console.log('%c🚀 Voyage Sans Frontières - IAI WebJam 2025', 'color: #00f5ff; font-size: 20px; font-weight: bold;');
              console.log('%c💻 Projet développé avec Next.js, Three.js & Framer Motion', 'color: #bf00ff; font-size: 14px;');
              console.log('%c🌍 Un monde connecté au-delà des barrières', 'color: #00ff80; font-size: 14px;');
              
              // Monitoring des erreurs JavaScript (développement)
              if (typeof window !== 'undefined') {
                window.addEventListener('error', function(e) {
                  console.error('Erreur JS:', e.error);
                });
                
                window.addEventListener('unhandledrejection', function(e) {
                  console.error('Promise rejetée:', e.reason);
                });
              }
              
              // Performance monitoring basique
              window.addEventListener('load', function() {
                setTimeout(function() {
                  if (window.performance) {
                    const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
                    console.log('Temps de chargement:', loadTime + 'ms');
                  }
                }, 0);
              });
            `,
          }}
        />
      </body>
    </Html>
  )
}