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

  #deck;

  constructor(deck) {
    this.#deck = deck;
    this.constellationSkies.update(
      deck.getCards().map((card) => new ConstellationSkyPM(card)),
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

  getSelectedCard() {
    return this.selectedConstellationSky.peek()?.card ?? null;
  }

  syncWithDeck() {
    this.constellationSkies.update(
      this.constellationSkies.peek().filter((pm) => this.#deck.has(pm.card)),
    );
    const selected = this.selectedConstellationSky.peek();
    if (selected && !this.#deck.has(selected.card)) {
      this.selectedConstellationSky.update(null);
    }
  }
}

/**
 * The PM of a Sky with a single constellation and a name for that constellation.
 */
export class ConstellationSkyPM {
  constructor(card) {
    this.card = card;
    this.skyPM = new SkyPM(card.sky);
    this.constellationName = card.name;
  }
}
