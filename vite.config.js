import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/Persistent-Todo-with-useReducer/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})