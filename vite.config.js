import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/RoutineBoss/', // Must match exact GitHub repo name (case-sensitive!)
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1000,
  },
})
