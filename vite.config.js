import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  // Установка базового пути
  // '/' гарантирует, что ресурсы (JS, CSS) будут загружаться из корня сервера.
  // Это стандартная и рекомендуемая настройка для большинства проектов.
  base: '/', 
  
  plugins: [
    react(), 
    tailwindcss()
  ],
})