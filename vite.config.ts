import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_ACTIONS
    ? '/SIC26-Caracterizacion-y-analisis-estadistico-del-abandono-escolar-institucional-en-el-Ecuador/'
    : '/',
  plugins: [react(), tailwindcss()],
})
