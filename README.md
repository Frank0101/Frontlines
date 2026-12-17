# Frontlines

Browser game built with [Phaser 4](https://phaser.io), Vite and TypeScript.

- **GitHub Pages:** https://frank0101.github.io/Frontlines
- **Local:** http://localhost:5173 (after `npm run dev`)

## Commands

```bash
npm ci               # install from the lockfile
npm run dev          # dev server with hot reload
npm run build        # type check + production build into dist/
npm run check        # formatting, type check and production build (same as PR CI)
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

## Contributing

Start with [AGENTS.md](AGENTS.md) for the workflow, decision records and gameplay specs.
