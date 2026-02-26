import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: 'index.html',
        portfolio: 'portfolio.html',
        about: 'about.html',
        contact: 'contact.html'
      }
    }
  }
})
