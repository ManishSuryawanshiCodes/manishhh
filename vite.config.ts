import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

function preloadHeroFonts(): Plugin {
  const heroFontPattern =
    /(geist-latin-(?:400|700)-normal|geist-mono-latin-400-normal|instrument-serif-latin-400-italic).*\.woff2$/
  return {
    name: 'preload-hero-fonts',
    enforce: 'post',
    transformIndexHtml(html, ctx) {
      if (!ctx.bundle) return html
      const tags = Object.keys(ctx.bundle)
        .filter((fileName) => heroFontPattern.test(fileName))
        .map((fileName) => ({
          tag: 'link',
          attrs: {
            rel: 'preload',
            as: 'font',
            type: 'font/woff2',
            href: `/${fileName}`,
            crossorigin: 'anonymous',
          },
          injectTo: 'head' as const,
        }))
      return { html, tags }
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadHeroFonts()],
  build: {
    chunkSizeWarningLimit: 1000,
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter((dep) => !dep.includes('three-vendor') && !dep.includes('EmbeddingCanvas')),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            /[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom)[\\/]/.test(
              id,
            )
          ) {
            return 'react-vendor'
          }
          if (
            /[\\/]node_modules[\\/](three|@react-three|react-reconciler|its-fine|suspend-react|zustand)[\\/]/.test(
              id,
            )
          ) {
            return 'three-vendor'
          }
        },
      },
    },
  },
})
