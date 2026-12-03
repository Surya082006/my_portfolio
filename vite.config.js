import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages project sites, set base to '/<your-repo-name>/'
// e.g. base: '/portfolio/'. For Vercel / Netlify / user site keep './'.
export default defineConfig({
  plugins: [react()],
  base: './',
})
