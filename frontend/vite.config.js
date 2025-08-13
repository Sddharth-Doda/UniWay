import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  optimizeDeps: {
    include: [
      "mapbox-gl",
      "@mapbox/mapbox-gl-directions"
    ],
  },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "https://uniway-backend.onrender.com",
        changeOrigin: true,
        secure: false
      }
    }
  }
})
