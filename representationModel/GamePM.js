import { SkyPM } from "./SkyPM.js";
import { ConstellationsCardsPM } from "./ConstellationsCardsPM.js";

export class GamePM {
  #skyPm;
  #constellationsCardsPM;
  constructor(game) {
    this.#skyPm = new SkyPM(game.sky, this);
    this.#constellationsCardsPM = new ConstellationsCardsPM(
      game.constellations,
    );
  }

  getSkyPM() {
    return this.#skyPm;
  }

  getConstellationsCardsPM() {
    return this.#constellationsCardsPM;
  }

  getCurrentlyActiveConstellationName() {
    return this.#constellationsCardsPM.getCurrentlyActiveConstellationName();
  }
}
