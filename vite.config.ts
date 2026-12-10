import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Open the dev server in Chrome unless BROWSER is already set (e.g. BROWSER=none).
process.env.BROWSER ??= 'chrome'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    open: true,
  },
})
