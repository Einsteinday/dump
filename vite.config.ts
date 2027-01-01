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
      includeAssets: [
        'icon.svg',
        'sanctuary/home.jpg',
        'sanctuary/desert-ring.jpg',
        'sanctuary/observatory.jpg',
        'sanctuary/monoliths.jpg',
      ],
      manifest: {
        name: 'DUMP — Soul · Mind · Body',
        short_name: 'DUMP',
        description: 'A cinematic digital sanctuary for capturing sparks and closing loops.',
        theme_color: '#0C0D10',
        background_color: '#0C0D10',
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
