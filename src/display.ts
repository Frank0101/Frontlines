import Phaser from 'phaser';

/** Logical game size: all scene coordinates use this space. */
export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 720;

/** Pixel density cap, to keep rendering light on very dense screens. */
const MAX_DPR = 2;

/**
 * Fits the canvas to the window keeping the 16:9 aspect ratio, with an internal
 * resolution equal to the physical pixels it occupies on screen.
 * This way the browser never has to scale the image (= no blurriness).
 */
export function fitToWindow(game: Phaser.Game) {
  const apply = () => {
    const parent = game.scale.parent as HTMLElement | null;
    const canvas = game.canvas;
    if (!parent || !canvas) return;

    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), MAX_DPR);
    const fit = Math.min(parent.clientWidth / GAME_WIDTH, parent.clientHeight / GAME_HEIGHT);

    // On-screen size (CSS pixels) and internal resolution (physical pixels).
    const cssWidth = Math.floor(GAME_WIDTH * fit);
    const cssHeight = Math.floor(GAME_HEIGHT * fit);
    const width = Math.round(cssWidth * dpr);
    const height = Math.round(cssHeight * dpr);

    canvas.style.width = `${cssWidth}px`;
    canvas.style.height = `${cssHeight}px`;
    game.scale.zoom = 1 / dpr;
    game.scale.resize(width, height);
  };

  if (game.isBooted) apply();
  else game.events.once(Phaser.Core.Events.READY, apply);

  window.addEventListener('resize', apply);
  // Pixel density change (e.g. window moved to an external monitor).
  const watchDpr = () => {
    matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`).addEventListener(
      'change',
      () => {
        apply();
        watchDpr();
      },
      { once: true },
    );
  };
  watchDpr();
}

/**
 * Call at the start of create() in every scene.
 * Sets the camera zoom so the scene always works in GAME_WIDTH × GAME_HEIGHT,
 * and renders text at the screen's real resolution.
 */
export function setupHiDpiCamera(scene: Phaser.Scene) {
  const getZoom = () => scene.scale.width / GAME_WIDTH;

  const fixText = (obj: Phaser.GameObjects.GameObject) => {
    if (obj instanceof Phaser.GameObjects.Text) obj.setResolution(getZoom());
  };

  const apply = () => {
    scene.cameras.main
      .setSize(scene.scale.width, scene.scale.height)
      .setOrigin(0, 0)
      .setZoom(getZoom());
    scene.children.list.forEach(fixText);
  };

  apply();
  scene.scale.on(Phaser.Scale.Events.RESIZE, apply);
  scene.events.on(Phaser.Scenes.Events.ADDED_TO_SCENE, fixText);
  scene.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
    scene.scale.off(Phaser.Scale.Events.RESIZE, apply);
    scene.events.off(Phaser.Scenes.Events.ADDED_TO_SCENE, fixText);
  });
}
