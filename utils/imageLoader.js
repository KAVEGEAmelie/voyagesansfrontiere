// utils/imageLoader.js
// Custom image loader pour Next.js avec export statique

export default function customImageLoader({ src, width, quality }) {
  // Pour l'export statique, on retourne simplement l'URL de l'image
  // sans transformation car Next.js Image Optimization n'est pas disponible
  return src
}