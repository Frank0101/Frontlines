# Frontlines

Gioco per browser realizzato con [Phaser 4](https://phaser.io), Vite e TypeScript.

## Comandi

```bash
npm install          # installa le dipendenze
npm run dev          # server di sviluppo con ricarica automatica
npm run build        # controllo dei tipi + build di produzione in dist/
npm run preview      # prova in locale la build di produzione
npm run format       # formatta il codice con Prettier
```

## Struttura

```
index.html            pagina che ospita il gioco
public/               file statici (immagini, audio…) serviti così come sono
src/
  main.ts             configurazione e avvio di Phaser
  display.ts          adattamento alla finestra e schermi ad alta densità (Retina)
  scenes/             una classe per ogni scena del gioco
```

Le scene lavorano in coordinate logiche 1280×720 (`GAME_WIDTH` × `GAME_HEIGHT`).
Ogni scena deve chiamare `setupHiDpiCamera(this)` all'inizio di `create()`.
