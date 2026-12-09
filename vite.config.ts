import { defineConfig } from 'vite';

export default defineConfig({
  // Percorsi relativi: il gioco funziona sia alla radice di un dominio sia in una
  // sottocartella (es. GitHub Pages: https://<utente>.github.io/Frontlines/).
  base: './',
  build: {
    // Phaser da solo pesa ~1.3 MB: alziamo la soglia per non avere l'avviso a ogni build.
    chunkSizeWarningLimit: 2000,
  },
});
