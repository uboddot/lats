import { Sky } from "./Sky.js";
import { Constellation, ConstellationLine } from "./Constellation.js";
import { ConstellationCard } from "./ConstellationDeck.js";

function card(name, width, height, coordLines) {
  const sky = new Sky(width, height);
  const lines = coordLines.map(
    ([[c1, r1], [c2, r2]]) =>
      new ConstellationLine(sky.tileAt(c1, r1), sky.tileAt(c2, r2)),
  );
  sky.addConstillation(new Constellation(lines, name));
  return new ConstellationCard(name, sky);
}

export function createStarterCards() {
  // prettier-ignore
  return [
    card("bunny", 2, 2, [[[0, 0], [1, 1]]]),
    card("dino",  3, 2, [[[0, 0], [1, 0]], [[1, 0], [2, 1]]]),
  ];
}
