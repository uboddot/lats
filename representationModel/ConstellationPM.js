import { Reducer, State } from "../laf/index.js";

export const CONSTELLATION_COLORS = [
  "#a8c8ff", // sky blue
  "#9ee8ff", // cyan
  "#9dffd2", // aqua mint
  "#c8ff9e", // lime
  "#fff59e", // lemon
  "#ffd09e", // apricot
  "#ffa8a8", // coral
  "#ffa3d9", // pink
  "#dba8ff", // lilac
  "#b3b3ff", // periwinkle
];

export class ConstellationPM {
  lines = [];
  color = "green";
  name = null;
  /** flag for constellation card is hovered */
  hovered = new State(false);

  /** flag for constellation card is selected */
  selected = new Reducer((v) => !v, false);

  constructor(lines = [], constellationName) {
    this.lines = lines;
    this.color = CONSTELLATION_COLORS.at(
      Math.random() * CONSTELLATION_COLORS.length,
    );
    this.name = constellationName;
  }

  static fromModel(constellation, pmByTile) {
    return new ConstellationPM(
      constellation.getLinesAsArray().map((line) => {
        return {
          from: pmByTile.get(line.fromTile),
          to: pmByTile.get(line.toTile),
        };
      }),
      constellation.name,
    );
  }

  /**
   * To mark the constellation as hovered or not.
   * @param {Boolean} boolean
   */
  setHovered(boolean) {
    this.hovered.update(boolean);
  }

  /**
   * Mark constellation as selected.
   */
  dispatchSelected() {
    this.selected.dispatch();
  }
}
