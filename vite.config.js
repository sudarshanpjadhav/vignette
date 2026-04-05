import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Load environment variables
const env = import.meta.env

// Vite configuration
export default defineConfig({
  plugins: [react()],
  server: {
    port: env.VITE_PORT || 3000,
    host: env.VITE_HOST || '0.0.0.0',
    open: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'src/main.jsx')
      }
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "./src/styles/variables.scss";`
      }
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  }
})

/**
 * Vite configuration for the Vignette project.
 *
 * @module vite.config.js
 * @author Vignette Team
 * @version 1.0.0
 */