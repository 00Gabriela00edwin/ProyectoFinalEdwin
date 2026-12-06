import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/ProyectoFinalEdwin/",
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