import { SkyPM } from "./SkyPM.js";
import { State } from "../laf/index.js";

/**
 * @description Constellations (Skies with one constellation) for the player to draw on the Sky (Board).
 */
export class ConstellationsCardsPM {
  /**
   * @type {Array<ConstellationSky>}
   * @description An array of Skies with a constellation */
  constellationSkies = new State([]);

  /**
   * @type {ConstellationSky}
   * @description The currently selected Constellation Sky
   */
  selectedConstellationSky = new State(null);

  constructor(constellations) {
    constellations
      .getAsArray()
      .map((constellationSky) =>
        this.constellationSkies.update([
          ...this.constellationSkies.peek(),
          new ConstellationSky(constellationSky),
        ]),
      );
  }

  /**
   * Updates the selected Constellation. If the constellation was already active, unselect it.
   * @param {ConstellationSky} constellation
   */
  selectCard(constellation) {
    this.selectedConstellationSky.update(
      constellation === this.selectedConstellationSky.peek()
        ? null
        : constellation,
    );
  }

  isSelected(constellation) {
    console.log("checked selected");
    return constellation === this.selectedConstellationSky.subscribe();
  }

  getCurrentlyActiveConstellationName() {
    const currentySelected = this.selectedConstellationSky.peek();
    this.selectedConstellationSky.update(null);
    this.constellationSkies.update(
      this.constellationSkies.peek().filter((sky) => sky !== currentySelected),
    );
    return currentySelected.constellationName;
  }
}

export class ConstellationSky {
  constructor(constellationSkyModel) {
    this.skyPM = new SkyPM(constellationSkyModel.sky);
    this.constellationName = constellationSkyModel.constellationName;
  }
}
