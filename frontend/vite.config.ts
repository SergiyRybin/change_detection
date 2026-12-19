import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Запити /api/* під час розробки йдуть на бекенд NestJS (порт 3000)
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { '/api': 'http://localhost:3000' } },
});
