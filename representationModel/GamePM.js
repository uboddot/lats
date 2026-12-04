import { SkyPM } from "./SkyPM.js";
import { ConstellationsCardsPM } from "./ConstellationsCardsPM.js";

export class GamePM {
  #game;
  #skyPm;
  #constellationsCardsPM;

  constructor(game) {
    this.#game = game;
    this.#skyPm = new SkyPM(game.sky);
    this.#constellationsCardsPM = new ConstellationsCardsPM(game.deck);
  }

  saveConstellation() {
    const card = this.#constellationsCardsPM.getSelectedCard();
    const lines = this.#skyPm.getDraftLines();

    const error = this.#game.checkCommit(card, lines);
    if (error) {
      alert(error);
      return;
    }

    this.#game.commitConstellation(card, lines);
    this.#skyPm.clearDraft();
    this.#skyPm.syncConstellations();
    this.#constellationsCardsPM.syncWithDeck();
  }

  getSkyPM() {
    return this.#skyPm;
  }

  getConstellationsCardsPM() {
    return this.#constellationsCardsPM;
  }
}
