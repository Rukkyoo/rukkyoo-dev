import { existsSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // The CV links only render when this file exists, so they can never be broken.
  define: { __HAS_CV__: JSON.stringify(existsSync('public/michael-omonedo-cv.pdf')) },
})
