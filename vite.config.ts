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
      for (const dir of ['assets/plates', 'fonts', 'images']) {
        const src = resolve(root, dir)
        const dest = resolve(dist, dir)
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
