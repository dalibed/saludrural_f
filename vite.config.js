import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ✅ si no la tienes, agrégala
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',   // <-- esto habilita el uso de "@/..."
    },
  },
})
