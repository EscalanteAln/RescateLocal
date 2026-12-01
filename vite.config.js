import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

function copyRootScriptsAndAssets() {
  const filesToCopy = [
    'app.js',
    'cat-interactive.js',
    'styles.css',
    'como-funciona-3d.html',
    'hero-section.html',
    'hero-lomo-saltado.png',
    'hero-salad.jpg',
    'cat-orange-tabby.png',
    'bg-greenhouse-cafe.jpg',
    'logo-rescate-local.png',
  ]

  return {
    name: 'copy-root-scripts-and-assets',
    closeBundle() {
      const rootDir = process.cwd()
      const distDir = path.resolve(rootDir, 'dist')
      if (!fs.existsSync(distDir)) return

      for (const file of filesToCopy) {
        const src = path.resolve(rootDir, file)
        const dest = path.resolve(distDir, file)
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, dest)
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), copyRootScriptsAndAssets()],
})
