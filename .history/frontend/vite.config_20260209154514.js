import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Ensure Vite watches file changes reliably inside Docker on macOS
    watch: {
      usePolling: true,
      interval: 100,
    },
  },
})
