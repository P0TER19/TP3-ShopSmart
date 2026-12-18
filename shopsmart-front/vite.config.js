import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Le frontend tourne sur http://localhost:5173 : c'est l'origine autorisée par CorsConfig côté backend.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
});
