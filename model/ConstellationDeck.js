export class ConstellationCard {
  constructor(name, sky) {
    this.name = name;
    this.sky = sky;
  }
}

export class ConstellationDeck {
  #cards;

  /** @param {ConstellationCard[]} cards */
  constructor(cards) {
    this.#cards = [...cards];
  }

  getCards() {
    return [...this.#cards];
  }

  has(card) {
    return this.#cards.includes(card);
  }

  remove(card) {
    if (!this.has(card)) {
      throw new Error(`Card ${card.name} is not in the deck`);
    }
    this.#cards = this.#cards.filter((c) => c !== card);
  }
}
