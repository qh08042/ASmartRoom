import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

const proxy = {
  '/env1': {
    target: 'http://127.0.0.1:8765',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/env1/, '')
  },
  '/env2': {
    target: 'http://127.0.0.1:8766',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/env2/, '')
  }
}

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: {
    proxy
  },
  preview: {
    proxy
  }
})
