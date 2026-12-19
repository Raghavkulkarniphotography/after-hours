import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Base path: set VITE_BASE=/your-repo-name/ for GitHub Pages (the workflow does this automatically).
export default defineConfig({ base: process.env.VITE_BASE || './', plugins: [react()] });
