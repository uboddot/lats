import { TilePM } from "./TilePM.js";
import { State } from "../laf/reactive.js";
import { CursorPM } from "./CursorPM.js";
import { ConstellationPM } from "./ConstellationPM.js";

export class SkyPM {
  /**
   * @description the currently selected tile.
   * @type {TilePM}
   */
  selectedTile = new State(null);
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

  /**
   * No new line is being drawn.
   */
  unselectTile() {
    if (this.selectedTile.peek() === null) return;
    this.selectedTile.peek().showAsSelected(false);
    this.selectedTile.update(null);
    this.toCursorLine.update(null);
  }

  /**
   * If no tile is yet selected, safe the selected tile under selectedTile and update cursor.
   * If the selected tile was already selected, unselect it.
   * If another tile was already selected, build a new line and reset the selectedTile to null.
   * @param {TilePM} selectedTile
   * @param {Boolean} continueDrawing
   */
  selectTile(selectedTile, continueDrawing) {
    if (this.selectedTile.peek() === null) {
      this.selectedTile.update(selectedTile);
      selectedTile.showAsSelected(true);
      this.toCursorLine.update({
        from: selectedTile.pointOfStar(),
      });
      return;
    } else {
      // selected twice unselects it.
      if (this.selectedTile.peek() === selectedTile) {
        this.unselectTile();
        return;
      }
      let fromStar = this.selectedTile.peek();
      this.lines.update([
        ...this.lines.peek(),
        {
          from: fromStar,
          to: selectedTile,
        },
      ]);
      fromStar.showAsSelected(false);
      this.toCursorLine.update(
        continueDrawing
          ? {
              from: selectedTile.pointOfStar(),
            }
          : null,
      );
      this.selectedTile.update(continueDrawing ? selectedTile : null);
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
