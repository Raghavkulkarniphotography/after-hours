import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The base path decides where the game is served from.
//  - Default './' works on any GitHub Pages address, whatever your repository is called.
//  - The GitHub Actions workflow sets VITE_BASE automatically (e.g. "/after-hours/").
//  - To force a value yourself:  VITE_BASE=/my-repo/ npm run build
export default defineConfig({
  base: process.env.VITE_BASE || './',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          r3f: ['@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
});
