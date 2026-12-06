import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import process from 'node:process'

// El mismo código se publica en dos lugares:
// - Vercel: el sitio vive en la raíz del dominio (Vercel define VERCEL=1 al compilar)
// - GitHub Pages: el sitio vive en /ProyectoFinalEdwin/ (npm run deploy)
const onVercel = Boolean(process.env.VERCEL)
const base = onVercel ? '/' : '/ProyectoFinalEdwin/'
const siteUrl = onVercel
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL}/`
  : 'https://00gabriela00edwin.github.io/ProyectoFinalEdwin/'

// https://vitejs.dev/config/
export default defineConfig({
  base,
  plugins: [
    react(),
    {
      // Completa las URL absolutas (canonical, Open Graph) según dónde se publique
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', siteUrl),
    },
  ],
  build: {
    rollupOptions: {
      output: {
        // Librerías pesadas en archivos aparte: cargan en paralelo y se cachean mejor
        manualChunks: {
          firebase: ["firebase/app", "firebase/firestore"],
          react: ["react", "react-dom", "react-router-dom"],
        },
      },
    },
  },
})
