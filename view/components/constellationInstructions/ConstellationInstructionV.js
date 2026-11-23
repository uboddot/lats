import { ConstellationCardV } from "./ConstellationCardV.js";
import { h } from "../../../laf/index.js";
import { linkCSS } from "../util.js";
import { ConstellationsCardsPM } from "../../../representationModel/ConstellationsCardsPM.js";
import { GameContext } from "../../../contexts.js";

linkCSS("./constellationInstruction.css", import.meta.url);

/**
 * @description Lays out the constellation cards
 * @param {ConstellationsCardsPM} constellationsCardsPM
 * @returns
 */
export function ConstellationInstructionV() {
  const constellationsCardsPM = GameContext.use().getConstellationsCardsPM();

  return h(
    "div",
    {
      class: "constellation-instruction",
    },
    // "here goes constellation cards",
    () =>
      constellationsCardsPM.constellationSkies
        .subscribe()
        .map((constellation, i) =>
          h(
            "div",
            {
              style: `--card-position: ${i}`,
              onclick: () => {
                constellationsCardsPM.selectedConstellationSky.update(
                  constellation,
                );
              },
            },
            ConstellationCardV(
              constellation,
              constellationsCardsPM.isSelected(constellation),
            ),
          ),
        ),
  );
}
