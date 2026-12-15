import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// The production site is served from the root of its custom domain, so
// VITE_BASE_PATH is `/`. Project-page deployments can set /<repo>/ here while
// local development stays at the root.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react()],
    base: env.VITE_BASE_PATH || '/',
  }
})
