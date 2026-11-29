// Vite settings. You rarely need to change this file.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import gitData from './vite-plugins/git-data.js';

export default defineConfig({
  // gitData gives the app the Git history, see vite-plugins/git-data.js.
  plugins: [react(), gitData()],
  // GitHub Pages serves the site from /<repository-name>/.
  // The deploy workflow sets BASE_PATH automatically, so every copy of this
  // template works without changes. Locally the site runs from "/".
  base: process.env.BASE_PATH || '/',
});
