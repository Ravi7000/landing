import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  css: {
    modules: {
      generateScopedName:
        process.env.NODE_ENV === 'production' ? '[hash:base64:8]' : '[name]_[local]_[hash:base64:5]',
    },
    preprocessorOptions: {
      scss: {
        silenceDeprecations: ['legacy-js-api'],
      },
    },
  },
  // DEV ONLY: proxy /api requests through Vite so the browser sees same-origin (localhost)
  // while the backend sees requests arriving from loadbalancer.messagefromheaven.com.
  // `changeOrigin` rewrites the Host/Origin headers; `cookieDomainRewrite` rewrites Set-Cookie
  // Domain so cookies stick on localhost. Remove once BE CORS is fixed.
  server: {
    proxy: {
      // Catalog + checkout — AWS API Gateway
      '/api/catalog': {
        target: 'https://r1arl2rt48.execute-api.eu-central-1.amazonaws.com',
        changeOrigin: true,
        secure: true,
      },
      '/api/checkout': {
        target: 'https://r1arl2rt48.execute-api.eu-central-1.amazonaws.com',
        changeOrigin: true,
        secure: true,
      },
      '/api/subscription': {
        target: 'https://e7h6h4glw0.execute-api.eu-central-1.amazonaws.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => `/prod${path}`,
      },
      // Auth, contact, newsletter, etc.
      '/api': {
        target: 'https://loadbalancer.messagefromheaven.com',
        changeOrigin: true,
        secure: false,
        cookieDomainRewrite: 'localhost',
      },
    },
  },
  build: {
    // No manualChunks: splitting vendors caused React to be undefined in some chunks (createContext/useState errors in prod).
    // Let Vite use default chunking so all deps share the same React instance.
    chunkSizeWarningLimit: 600,
  },
})
