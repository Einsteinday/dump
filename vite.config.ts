import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'portal/mind.jpg', 'portal/soul.jpg', 'portal/body.jpg'],
      manifest: {
        name: 'DUMP — Soul · Mind · Body',
        short_name: 'DUMP',
        description: 'A quiet late-night broadsheet for capturing sparks and closing loops.',
        theme_color: '#F4F0E8',
        background_color: '#F4F0E8',
        display: 'standalone',
        orientation: 'portrait',
        start_url: './',
        icons: [
          {
            src: 'icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
})
