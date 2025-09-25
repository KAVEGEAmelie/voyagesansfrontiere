import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export statique
  output: "export",
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  distDir: "out",

  // Images
  images: {
    unoptimized: true,
    loader: "custom",
    loaderFile: "./utils/imageLoader.js",
  },

  // Compression
  compress: true,
  poweredByHeader: false,
  generateEtags: false,

  // Sécurité
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline' fonts.googleapis.com; font-src 'self' fonts.gstatic.com; img-src 'self' data: blob:; media-src 'self' data: blob:; connect-src 'self';",
          },
        ],
      },
    ];
  },

  // Webpack custom avec typage correct
  webpack: (config: any, { buildId, dev, isServer, defaultLoaders, webpack }: any) => {
    // Audio & vidéo
    config.module?.rules?.push({
      test: /\.(mp3|wav|ogg|mp4|webm|glb|gltf)$/,
      type: "asset/resource",
      generator: {
        filename: "static/media/[hash][ext][query]",
      },
    });

    // Shaders GLSL
    config.module?.rules?.push({
      test: /\.(glsl|vs|fs|vert|frag)$/,
      type: "asset/source",
    });

    // Alias Three.js
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...config.resolve.alias,
      three: "three/build/three.module.js",
    };

    // Optimisation bundle
    if (!dev && !isServer) {
      config.optimization = {
        ...config.optimization,
        usedExports: true,
        sideEffects: false,
        splitChunks: {
          chunks: "all",
          cacheGroups: {
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: "vendors",
              chunks: "all",
            },
            three: {
              test: /[\\/]node_modules[\\/](three|@react-three)[\\/]/,
              name: "three",
              chunks: "all",
            },
            framer: {
              test: /[\\/]node_modules[\\/]framer-motion[\\/]/,
              name: "framer-motion",
              chunks: "all",
            },
          },
        },
      };
    }

    return config;
  },

  experimental: {
    optimizeCss: true,
    scrollRestoration: true,
  },

  // Redirections
  async redirects() {
    return [
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
    ];
  },

  // Rewrites
  async rewrites() {
    return [
      {
        source: "/sitemap.xml",
        destination: "/api/sitemap",
      },
    ];
  },
};

// Analyse bundle
const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

export default withBundleAnalyzer(nextConfig);
