import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base so built assets resolve cleanly on localhost
// and any GitHub Pages subpath (https://<user>.github.io/<repo>/).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
