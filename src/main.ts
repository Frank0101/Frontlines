import Phaser from 'phaser';
import { fitToWindow, GAME_HEIGHT, GAME_WIDTH } from './display';
import { MainScene } from './scenes/MainScene';

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: '#1d2330',
  scale: {
    // Resizing is handled by fitToWindow, at the screen's real resolution.
    mode: Phaser.Scale.NONE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [MainScene],
});

fitToWindow(game);
