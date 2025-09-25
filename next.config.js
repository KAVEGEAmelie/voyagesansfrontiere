// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuration pour l'export statique (déploiement sur GitHub Pages, Netlify, etc.)
  // Commenté pour le développement - à décommenter pour la build de production
  // output: 'export',
  // trailingSlash: true,
  // skipTrailingSlashRedirect: true,
  // distDir: 'out',
  
  // Configuration des images (nécessaire pour l'export statique)
  images: {
    unoptimized: true,
    loader: 'custom',
    loaderFile: './utils/imageLoader.js'
  },
  
  // Configuration du base path (à modifier selon votre déploiement)
  // Décommentez la ligne suivante si vous déployez sur GitHub Pages
  // basePath: '/voyage-sans-frontieres',
  // assetPrefix: '/voyage-sans-frontieres/',
  
  // Compression et optimisations
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  
  // Variables d'environnement publiques
  env: {
    SITE_NAME: 'Voyage Sans Frontières',
    SITE_DESCRIPTION: 'Un monde connecté au-delà des barrières - IAI WebJam 2025',
    SITE_URL: process.env.NODE_ENV === 'production' 
      ? 'https://your-username.github.io/voyage-sans-frontieres' 
      : 'http://localhost:3000',
  },
  
  // Configuration du bundler Webpack
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    // Support des fichiers audio et vidéo
    config.module.rules.push({
      test: /\.(mp3|wav|ogg|mp4|webm|glb|gltf)$/,
      type: 'asset/resource',
      generator: {
        filename: 'static/media/[hash][ext][query]',
      },
    })
    
    // Support des shaders GLSL pour Three.js
    config.module.rules.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      type: 'asset/source',
    })
    
    // Configuration sans alias Three.js obsolète
    // (laissé pour la configuration moderne de Three.js)
    
    // Optimisation du bundle
    if (!dev && !isServer) {
      config.optimization = {
        ...config.optimization,
        usedExports: true,
        sideEffects: false,
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              chunks: 'all',
            },
            three: {
              test: /[\\/]node_modules[\\/](three|@react-three)[\\/]/,
              name: 'three',
              chunks: 'all',
            },
            framer: {
              test: /[\\/]node_modules[\\/]framer-motion[\\/]/,
              name: 'framer-motion',
              chunks: 'all',
            }
          }
        }
      }
    }
    
    return config
  },
  
  // Configuration expérimentale
  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
  },
}

// Plugin pour l'analyse du bundle (développement uniquement)
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer(nextConfig)