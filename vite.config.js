// Vite settings. You rarely need to change this file.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import gitData from './vite-plugins/git-data.js';

export default defineConfig({
  // gitData gives the app the Git history, see vite-plugins/git-data.js.
  plugins: [react(), gitData()],
  // GitHub Pages serves the site from /<repository-name>/.
  // The deploy workflow sets BASE_PATH from the repository name, so the
  // original and every fork work without changes. Locally the site runs
  // from "/".
  base: process.env.BASE_PATH || '/',
  // The checkmarks are saved per address, and the port is part of it.
  // If 5173 is taken, stop with an error instead of moving to 5174, where
  // every checkmark would be gone. See docs/adr/0007-participant-journey.md.
  server: { port: 5173, strictPort: true },
});
