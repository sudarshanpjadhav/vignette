import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Noxen CSS design system colors
const noxenColors = {
  primary: '#5C4033', // Earthy brown
  secondary: '#8C6B5B', // Slightly lighter brown
  accent: '#D9B08C', // Warm tan
  background: '#F4F1DE', // Soft off-white
  text: '#333333' // Dark gray
}

export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @import "src/styles/variables.scss";
          @import "src/styles/mixins.scss";
        `
      }
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  server: {
    port: process.env.PORT || 3000,
    host: '0.0.0.0'
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom']
        }
      }
    }
  },
  define: {
    'process.env': {
      NODE_ENV: process.env.NODE_ENV,
      API_URL: process.env.API_URL,
      STORAGE_BUCKET: process.env.STORAGE_BUCKET
    }
  }
})