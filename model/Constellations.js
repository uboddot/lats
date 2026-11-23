import { Sky } from "./Sky.js";

/**
 * @description Holds a Set of Constellations and manages them.
 */
export class Constellations {
  /**
   * @type {Array<ConstellationSky>}
   */
  constellationSkies = [];
  constructor() {
    this.constellationSkies.push(
      new ConstellationSky(new Sky(2, 2), "bunny"),
      new ConstellationSky(new Sky(2, 2), "rabbit"),
      new ConstellationSky(new Sky(2, 2), "dino"),
      new ConstellationSky(new Sky(2, 2), "twin"),
    );
  }

  getAsArray() {
    return this.constellationSkies;
  }
}

class ConstellationSky {
  constructor(sky, constellationName) {
    this.sky = sky;
    this.constellationName = constellationName;
  }
}
