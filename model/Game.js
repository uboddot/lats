import { Sky } from "./Sky.js";
import { ConstellationCard, ConstellationDeck } from "./ConstellationDeck.js";
import { createStarterCards } from "./starterCards.js";
import { Constellation, ConstellationLine } from "./Constellation.js";

/**
 * @typedef {{ fromTile: Tile, toTile: Tile }} TilePair
 */

/**
 * @description The Game holding the Sky (Board), Constellations (to draw) and later scoring.
 */
export class Game {
  constructor() {
    this.sky = new Sky(10, 10);
    this.deck = new ConstellationDeck(createStarterCards());
  }

  /**
   * Chekcs whether the lines may be committed as the given card.
   * @param {ConstellationCard} card
   * @param {TilePair[]} lines
   * @returns {string | null} why its not allowed, or null if it is
   */
  checkCommit(card, lines) {
    if (!card) return "No constellation card selected";
    if (!this.deck.has(card)) return `"${card.name}" was already used`;
    if (lines.length === 0) return "Draw at least one line";
    const foreign = lines.some(
      ({ fromTile, toTile }) =>
        !this.sky.hasTile(fromTile) || !this.sky.hasTile(toTile),
    );
    if (foreign) return "Lines must be on the game sky";

    // Here will go checking logic
    return null;
  }

  /**
   *
   * @param {ConstellationCard} card
   * @param {TilePair[]} lines
   * @returns {Constellation} the new constellation
   */
  commitConstellation(card, lines) {
    const error = this.checkCommit(card, lines);
    if (error) throw new Error(error);

    const constellation = new Constellation(
      lines.map(
        ({ fromTile, toTile }) => new ConstellationLine(fromTile, toTile),
      ),
      card.name,
    );
    this.sky.addConstillation(constellation);
    this.deck.remove(card);
    return constellation;
  }
}
