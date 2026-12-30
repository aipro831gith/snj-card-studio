import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'node:path';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'assets/snj_logo_24k.png',
        'assets/snj_blank_plate_2k.jpg',
        'assets/default_jhumka_clean.jpg',
      ],
      manifest: {
        name: 'SNJ Card Studio — PVC Card & Business Profile PWA',
        short_name: 'SNJ Studio',
        description:
          'Offline-first Multi-Template PVC Card & XRF Gold Certificate Studio for Shree Narayan Jewellers.',
        theme_color: '#12352C',
        background_color: '#FAF8F4',
        display: 'standalone',
        orientation: 'any',
        icons: [
          {
            src: 'assets/snj_logo_24k.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        globPatterns: ['**/*.{js,css,html,ico,png,jpg,svg,woff2}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'node',
    globals: true,
  },
});
