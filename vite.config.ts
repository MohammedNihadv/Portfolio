import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { cpSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

function copyPortfolioAssets() {
  return {
    name: 'copy-portfolio-assets',
    closeBundle() {
      const root = process.cwd()
      const dist = resolve(root, 'dist')
      for (const item of [
        'assets/plates',
        'fonts',
        'images',
        'favicon.ico',
        'favicon-16x16.png',
        'favicon-32x32.png',
        'apple-touch-icon.png',
      ]) {
        const src = resolve(root, item)
        const dest = resolve(dist, item)
        if (existsSync(src)) {
          cpSync(src, dest, { recursive: true })
        }
      }
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), copyPortfolioAssets()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
})
