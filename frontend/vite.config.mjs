import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import istanbul from 'vite-plugin-istanbul';

// El proxy permite que el frontend llame a /api y /graphql con rutas relativas
// (el backend mock corre en el puerto 4000).
export default defineConfig({
  plugins: [
    react(),
    // Instrumenta el código para medir la cobertura de las pruebas end-to-end (Cypress).
    istanbul({
      include: 'src/*',
      exclude: ['node_modules', 'cypress', 'src/__tests__', 'src/test'],
      extension: ['.js', '.jsx'],
      requireEnv: false,
      cypress: true,
    }),
  ],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': 'http://localhost:4000',
      '/graphql': 'http://localhost:4000',
    },
  },
});
