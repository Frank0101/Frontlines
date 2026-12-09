# ADR-0001: Project foundation

- **Status:** Accepted
- **Date:** 2026-12-09

## Context

Frontlines is a browser game, developed as a personal project. Before any gameplay
work we need a baseline that:

- runs in the browser with no installation for the player;
- gives a fast development loop (hot reload, type checking);
- renders crisply on every screen, including high-DPI (Retina) displays;
- is publicly reachable and updates without manual deploy steps;
- keeps the codebase consistent as it grows, including when it is edited by AI agents.

This ADR records the decisions already taken and implemented for that baseline.

## Decision

### 1. Engine and toolchain

- **Phaser 4** (currently 4.2.1) as the game engine, renderer `Phaser.AUTO` (WebGL with
  Canvas fallback).
- **Vite** (currently 8.x) as dev server and bundler.
- **TypeScript** in `strict` mode. `npm run build` runs `tsc --noEmit` before `vite build`,
  so a type error fails the build.
- Dependency versions are pinned through `package-lock.json`; installs in CI use `npm ci`.
- The `fsevents` install script is denied via `allowScripts` in `package.json`: the
  package ships a prebuilt binary, so rebuilding it is unnecessary.

### 2. Project structure

```
index.html          page hosting the game (#game container)
public/             static assets served as-is (images, audio, …)
src/main.ts         Phaser game configuration and startup
src/display.ts      window fitting and high-DPI rendering
src/scenes/         one class per Phaser scene
docs/adr/           architecture decision records
```

Assets that Phaser loads by URL (`this.load.image(...)`) go in `public/`, so the same
relative path works in development and in production.

### 3. Rendering and screen fitting

- Scenes work in a **fixed logical space of 1280×720** (`GAME_WIDTH` × `GAME_HEIGHT`,
  16:9). Game code never uses physical canvas size.
- Phaser's built-in scaling (`Scale.FIT`) is **not** used, because it renders at a fixed
  resolution and lets the browser stretch the canvas, which looks blurry on Retina
  screens. Instead the Scale Manager runs in `Scale.NONE` mode and `fitToWindow()`
  (`src/display.ts`):
  - fits the game into the window keeping 16:9 (letterboxed, centered);
  - sets the canvas backing resolution to the **physical pixels** it occupies
    (CSS size × `devicePixelRatio`, capped at 2), so the browser never resamples it;
  - recomputes on window resize and on `devicePixelRatio` changes (e.g. moving the
    window to another monitor).
- Every scene calls **`setupHiDpiCamera(this)`** at the start of `create()`. It zooms the
  main camera so the scene keeps working in 1280×720, and re-renders every `Text` object
  at the current resolution (also for text added later and after resizes).

### 4. Hosting and deployment

- The game is hosted on **GitHub Pages**: https://frank0101.github.io/Frontlines/
- Pages source is **GitHub Actions**. The workflow `.github/workflows/deploy.yml` runs on
  every push to `master` (and manually): `npm ci`, `npm run build`, publish `dist/`.
- Vite uses `base: './'` (relative paths), so the build works under the `/Frontlines/`
  subpath and at a domain root alike.
- `build.chunkSizeWarningLimit` is raised to 2000 kB: Phaser alone is ~1.3 MB, so the
  default warning would fire on every build without being actionable.

### 5. Conventions

- **Formatting:** Prettier (single quotes, trailing commas, 100-character lines);
  `npm run format` / `npm run format:check`. Code is formatted before every commit.
- **Language:** everything written in the repository (code, comments, docs, ADRs, commit
  messages) is in English.
- **Branching:** work is committed directly on `master`; branches are created only when
  explicitly requested.

## Consequences

- The game is playable by anyone with a browser at a public URL, and every push to
  `master` redeploys it within a couple of minutes. A broken `master` is a broken live
  game, so `npm run build` must pass before pushing.
- GitHub Pages serves static files only: features that need a server (shared data,
  accounts, multiplayer) will require an external service and their own ADR.
- Text and graphics are crisp on high-DPI screens. The cost is a larger canvas
  (up to 4× the pixels on Retina) and one rule every scene must follow:
  call `setupHiDpiCamera(this)` first in `create()`, or the scene renders at the wrong
  scale.
- Because scaling is custom, Phaser's built-in scale modes must not be re-enabled
  without revisiting this ADR.
- The bundle is ~1.3 MB (~360 kB gzipped), dominated by Phaser. Acceptable for now;
  code splitting can be revisited if load time becomes a problem.
- Working directly on `master` keeps the flow simple for a single developer, but
  there is no review step before deploy.
