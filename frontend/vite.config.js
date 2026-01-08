import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    open: true, // automatically opens browser when running `vite`
    // port: 5173 // optional, Vite uses 5173 by default
  },
})
