import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './', // relative paths, so the site works in a subfolder such as GitHub Pages
  plugins: [react()],
})
