import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import helmet from 'helmet'

// https://vite.dev/config/

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss()
  ],
  // Security headers for dev server and preview
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      res.setHeader('X-Content-Type-Options', 'nosniff')
      res.setHeader('X-Frame-Options', 'SAMEORIGIN')
      res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
      res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()')
      // Content Security Policy – strict but allows self and Google Fonts (adjust if needed)
      const csp = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://*.supabase.co;"
      res.setHeader('Content-Security-Policy', csp)
      next()
    })
  },
  configurePreviewServer(server) {
    // Same headers for preview build
    server.middlewares.use((req, res, next) => {
      res.setHeader('X-Content-Type-Options', 'nosniff')
      res.setHeader('X-Frame-Options', 'SAMEORIGIN')
      res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
      res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()')
      const csp = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self' https://*.supabase.co;"
      res.setHeader('Content-Security-Policy', csp)
      next()
    })
  }
})

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
  ],
})
