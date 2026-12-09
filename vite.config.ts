import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' agar build bisa jalan di root domain Vercel maupun di subfolder.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
  },
});
