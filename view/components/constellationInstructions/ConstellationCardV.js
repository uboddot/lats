import { h } from "../../../laf/index.js";
import { SkyV } from "../board/SkyV.js";

/**
 * @description arranges a constellationSky in a card.
 * @param {ConstellationSkyPM} constellation
 * @returns
 */
export function ConstellationCardV(constellation, isSelected) {
  return h(
    "div",
    {
      class: `constellation-card ${isSelected ? "selected" : ""}`,
    },
    h("h2", {}, constellation.constellationName),
    isSelected ? SkyV(constellation.skyPM) : null,
  );
}
