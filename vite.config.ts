import { defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Generate unique build ID for EVERY build - ensures all files get new names
const BUILD_ID = Date.now().toString(36) + Math.random().toString(36).substr(2)
const BUILD_TIMESTAMP = new Date().toISOString()

console.log('🔨 Build ID:', BUILD_ID)
console.log('🕐 Build Time:', BUILD_TIMESTAMP)

// Plugin to inject build info into HTML - forces HTML to be different on each build
const htmlBuildInfoPlugin = (): Plugin => ({
  name: 'html-build-info',
  transformIndexHtml(html) {
    return html.replace(
      '</body>',
      `    <!-- Build: ${BUILD_TIMESTAMP} | ID: ${BUILD_ID} -->\n  </body>`
    )
  },
})

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), htmlBuildInfoPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // TOATE FISIERELE primesc nume unice cu BUILD_ID
        entryFileNames: `assets/[name].${BUILD_ID}.[hash].js`,
        chunkFileNames: `assets/[name].${BUILD_ID}.[hash].js`,
        assetFileNames: `assets/[name].${BUILD_ID}.[hash].[ext]`,
      }
    },
    sourcemap: false,
  },
  // Define global constant for cache busting in app
  define: {
    '__BUILD_ID__': JSON.stringify(BUILD_ID)
  }
})

