import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
    }),
    react(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

// Rajouter avec chatGPT, le fichier me faisait des reloads infinis.
// https://chatgpt.com/share/693c37b6-2c14-800f-a4d1-f964825d5db7
  server: {
    watch: {
      ignored: ['**/src/routeTree.gen.ts'],
    },
  },
})