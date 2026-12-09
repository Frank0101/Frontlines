# Frontlines

Browser game built with [Phaser 4](https://phaser.io), Vite and TypeScript.

- **Production:** https://frank0101.github.io/Frontlines/ (deployed automatically on every push to `master`)
- **Local:** http://localhost:5173 (after `npm run dev`)

## Commands

```bash
npm install          # install dependencies
npm run dev          # dev server with hot reload
npm run build        # type check + production build into dist/
npm run preview      # serve the production build locally
npm run format       # format the code with Prettier
```

## Structure

```
index.html            page hosting the game
public/               static files (images, audio…) served as-is
src/
  main.ts             Phaser configuration and startup
  display.ts          window fitting and high-DPI (Retina) rendering
  scenes/             one class per game scene
```

Scenes work in logical 1280×720 coordinates (`GAME_WIDTH` × `GAME_HEIGHT`).
Every scene must call `setupHiDpiCamera(this)` at the start of `create()`.
