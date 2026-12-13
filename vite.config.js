import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/todo-app/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})