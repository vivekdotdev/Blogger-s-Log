import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // The standalone demo ships only its own synthetic content and generated assets.
  publicDir: mode === 'demo' ? false : 'public',
}))
