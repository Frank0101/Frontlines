import Phaser from 'phaser';

/** Dimensioni logiche del gioco: tutte le coordinate delle scene usano questo spazio. */
export const GAME_WIDTH = 1280;
export const GAME_HEIGHT = 720;

/** Limite alla densità di pixel, per non appesantire il rendering su schermi molto densi. */
const MAX_DPR = 2;

/**
 * Adatta la canvas alla finestra mantenendo le proporzioni 16:9, con una
 * risoluzione interna pari ai pixel fisici che occupa sullo schermo.
 * Così il browser non deve mai ingrandire o rimpicciolire l'immagine (= niente sgranature).
 */
export function fitToWindow(game: Phaser.Game) {
  const apply = () => {
    const parent = game.scale.parent as HTMLElement | null;
    const canvas = game.canvas;
    if (!parent || !canvas) return;

    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), MAX_DPR);
    const fit = Math.min(parent.clientWidth / GAME_WIDTH, parent.clientHeight / GAME_HEIGHT);

    // Dimensione a schermo (pixel CSS) e risoluzione interna (pixel fisici).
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
  // Cambio di densità (es. finestra spostata su un monitor esterno).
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
 * Da chiamare all'inizio di create() in ogni scena.
 * Imposta lo zoom della camera in modo che la scena lavori sempre in
 * GAME_WIDTH × GAME_HEIGHT, e disegna i testi alla risoluzione reale dello schermo.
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
