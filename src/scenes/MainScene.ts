import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, setupHiDpiCamera } from '../display';

export class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene');
  }

  create() {
    setupHiDpiCamera(this);

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'Frontlines', {
        fontFamily: 'sans-serif',
        fontSize: '48px',
        color: '#ffffff',
      })
      .setOrigin(0.5);
  }
}
