import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths: the game works both at a domain root and in a subfolder
  // (e.g. GitHub Pages: https://<user>.github.io/Frontlines/).
  base: './',
  build: {
    // Phaser alone is ~1.3 MB: raise the limit to avoid the warning on every build.
    chunkSizeWarningLimit: 2000,
  },
});
