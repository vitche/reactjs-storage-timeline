import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Dev-only demo page: renders the widget straight from ../src with hot reload.
export default defineConfig({
  root: import.meta.dirname,
  plugins: [react()],
})
