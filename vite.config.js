import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // Automatically updates the app if you push new code later
      registerType: 'autoUpdate',

      // Tells the app to cache ALL your images, styling, and code for offline use
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,jpeg}']
      },

      // The "Manifest" tells the tablet how to display the app
      manifest: {
        name: 'Group Maker',
        short_name: 'Group Maker',
        description: 'Interactive offline group formation tool',
        theme_color: '#020617',
        background_color: '#020617',
        display: 'standalone', // Forces true full-screen mode
        start_url: '/',
        icons: [
          {
            src: '/images/app-icon.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/images/app-icon.png', // Using the same image for larger icon formats
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ]
})
