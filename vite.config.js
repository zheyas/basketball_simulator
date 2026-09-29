import { defineConfig } from 'vite'

export default defineConfig({
  // Относительные пути — сборка работает из любой директории хостинга
  base: './',
  build: {
    outDir: 'dist',
    // three.js большой, чтобы не было лишнего предупреждения при сборке
    chunkSizeWarningLimit: 1000,
  },
})
