/**
 * @description One Constellation
 */
export class Constellation {
  /** @typedef ConstellationLine[] */
  lines = [];
  /** @typedef String */
  name;

  /**
   * @param {Array<ConstellationLine>} lines
   * @param {String} name
   */
  constructor(lines, name) {
    this.lines = lines;
    this.name = name;
  }

  /**
   * @returns {Iterable} An Iterable of ConstellationLines
   */
  getLinesAsArray() {
    return this.lines;
  }
}

/**
 * @description A single Line of a Constellation, defined by the two tiles it connects.
 */
export class ConstellationLine {
  /**
   * @param {Tile} fromTile
   * @param {Tile} toTile
   */
  constructor(fromTile, toTile) {
    this.fromTile = fromTile;
    this.toTile = toTile;
  }
}
