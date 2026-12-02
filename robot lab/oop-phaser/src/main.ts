// Phaser poskytuje herni scenu, graficke objekty a typy konfigurace hry

import Phaser from "phaser";

// trida robota s vlastnosti body (ve Phaseru obdelnik), robot muze menit barvu, velikost, rotaci a polohu
class Robot {

  body: Phaser.GameObjects.Rectangle;

  constructor(scene: Phaser.Scene, x: number, y: number, size: number, color: number) {
    this.body = scene.add.rectangle(x,y,size,size,color);
  }

  move(dx: number, dy: number): void {
    this.body.x += dx;
    this.body.y += dy;
  }

  rotate(angle: number): void {
    this.body.angle += angle;
  }

  color(color: number): void {
    this.body.setFillStyle(color);
  }

  bigger(size: number): void {
    this.body.setScale(size);
  }

  smaller(size: number): void {
    this.body.setScale(size);
  }

  reset() {
    this.body.x = 600;
    this.body.y = 225;
    this.body.setAngle(0);
    this.body.setFillStyle(0xffffff);
    this.body.setScale(1);
  }

}

// funkce create vytvari konkretni instanci robota a nastavuje ovladani klavesami
function create(this: Phaser.Scene): void {
  const robot1 = new Robot(this, 600, 225, 80, 0xffffff);

  this.add.text(16, 16, "Arrows: move | R: rotate | B: bigger | S: smaller | R: reset\nQ: red | W: green | E: blue", {fontSize: "40px", color: "#000000"});
  // ovladani klavesami

  // pohyb
  this.input.keyboard?.on("keydown-UP", () => robot1.move(0, -20));
  this.input.keyboard?.on("keydown-DOWN", () => robot1.move(0, 20));
  this.input.keyboard?.on("keydown-LEFT", () => robot1.move(-20, 0));
  this.input.keyboard?.on("keydown-RIGHT", () => robot1.move(20, 0));

  // funkce
  this.input.keyboard?.on("keydown-R", () => robot1.rotate(45));
  this.input.keyboard?.on("keydown-B", () => robot1.bigger(2));
  this.input.keyboard?.on("keydown-S", () => robot1.smaller(-1));
  this.input.keyboard?.on("keydown-X", () => robot1.reset());

  // barvy
  this.input.keyboard?.on("keydown-Q", () => robot1.color(0xff6666));
  this.input.keyboard?.on("keydown-W", () => robot1.color(0x66ff66));
  this.input.keyboard?.on("keydown-E", () => robot1.color(0x6666ff));
}

// config nastavuje parametry a nastaveni hry
const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 2560,
  height: 1440,
  parent: "game",
  backgroundColor: 0xcccccc,
  scene: { create },
  scale: {
    mode: Phaser.Scale.FIT, 
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
}

// new Phaser.Game(config) vytvari hru s nastavenim z config
new Phaser.Game(config);
