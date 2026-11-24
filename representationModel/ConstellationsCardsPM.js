import { SkyPM } from "./SkyPM.js";
import { State } from "../laf/index.js";

/**
 * @description Constellations (Skies with one constellation) for the player to draw on the Sky (Board).
 */
export class ConstellationsCardsPM {
  /**
   * @type {Array<ConstellationSkyPM>}
   * @description An array of Skies with a constellation */
  constellationSkies = new State([]);

  /**
   * @type {ConstellationSkyPM}
   * @description The currently selected Constellation Sky
   */
  selectedConstellationSky = new State(null);

  constructor(constellations) {
    constellations
      .getAsArray()
      .map((constellationSky) =>
        this.constellationSkies.update([
          ...this.constellationSkies.peek(),
          new ConstellationSkyPM(constellationSky),
        ]),
      );
  }

  /**
   * Updates the selected Constellation. If the constellation was already active, unselect it.
   * @param {ConstellationSkyPM} constellation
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

/**
 * The PM of a Sky with a single constellation and a name for that constellation.
 */
export class ConstellationSkyPM {
  constructor(constellationSkyModel) {
    this.skyPM = new SkyPM(constellationSkyModel.sky);
    this.constellationName = constellationSkyModel.constellationName;
  }
}
