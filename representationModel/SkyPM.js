import { TilePM } from "./TilePM.js";
import { State } from "../laf/reactive.js";
import { CursorPM } from "./CursorPM.js";
import { ConstellationPM } from "./ConstellationPM.js";

export class SkyPM {
  selectedTiles = [];
  cursor = new CursorPM();
  lines = new State([]);
  toCursorLine = new State(null);

  /** The State of an array of ConstellationPM's  */
  constellations = new State([]); // of ConstellationPM

  constructor(sky, gamePM) {
    this.sky = sky;
    this.rows = sky.getHeight();
    this.columns = sky.getWidth();
    this.tiles = sky.tiles.flat().map((t) => new TilePM(t, this));
    const pmByTile = new Map(this.tiles.map((pm) => [pm.tile, pm]));
    this.tiles.forEach((pm) => {
      pm.neighbours = pm.tile.getNeighbours().map((nb) => pmByTile.get(nb));
    });
    sky.constillations.map((constellation) =>
      this.#instanciateConstellationsFromModel(constellation, pmByTile),
    );
    this.gamePM = gamePM;
  }

  selectTile(selectedTile) {
    if (this.selectedTiles.length === 0) {
      this.selectedTiles.push(selectedTile);
      selectedTile.showAsSelected(true);
      this.toCursorLine.update({
        from: selectedTile.pointOfStar(),
      });
      return;
    } else {
      if (this.selectedTiles.includes(selectedTile)) {
        this.selectedTiles.pop().showAsSelected(false);
        this.toCursorLine.update(null);
        return;
      }
      let fromStar = this.selectedTiles.pop();
      this.lines.update([
        ...this.lines.peek(),
        {
          from: fromStar,
          to: selectedTile,
        },
      ]);
      fromStar.showAsSelected(false);
      this.toCursorLine.update(null);
    }
  }

  /**
   * Save the current lines as a {@link ConstellationPM} {@link SkyPM.constellations} and then sets the current lines to be empty.
   */
  saveConstellation() {
    const nameOfConstellation =
      this.gamePM.getCurrentlyActiveConstellationName();

    let newConstellation = new ConstellationPM(
      this.lines.peek(),
      nameOfConstellation,
    );
    this.constellations.update([
      ...this.constellations.peek(),
      newConstellation,
    ]);
    this.lines.update([]);
  }

  safeConstillationToModel() {
    let modelLines = this.lines.peek().map((line) => {
      {
        return { fromTile: line.from.tile, toTile: line.to.tile };
      }
    });
    this.sky.addConstillation(modelLines);
  }

  #instanciateConstellationsFromModel(constellation, pmByTile) {
    this.constellations.update([
      ...this.constellations.peek(),
      ConstellationPM.fromModel(constellation, pmByTile),
    ]);
  }
}
