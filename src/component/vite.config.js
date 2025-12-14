import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/light-dark-mode-project/'   // <-- GitHub repo name
})
