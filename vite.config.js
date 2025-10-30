import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/payment-method-selector/',
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})