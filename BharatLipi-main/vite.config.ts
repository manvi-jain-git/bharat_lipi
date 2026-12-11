import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig(({ command }) => ({
  // Vite serves from / locally, and from /BharatLipi/ on GitHub Pages.
  base: command === 'build' ? '/BharatLipi/' : '/',

  plugins: [react(), tailwindcss()],

  resolve: {
    alias: {
      '@': path.resolve(process.cwd(), 'src'),
    },
  },

  server: {
    host: 'localhost',
    port: 5173,
    strictPort: true,
  },

  preview: {
    host: 'localhost',
    port: 4173,
    strictPort: true,
  },
}))
