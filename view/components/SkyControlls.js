import { GameContext } from "../../contexts.js";
import { h } from "../../laf/index.js";
import { linkCSS } from "./util.js";

linkCSS("./skyControlls.css", import.meta.url);

export function SkyControlls() {
  const skyPM = GameContext.use().getSkyPM();

  return h(
    "div",
    { class: "sky-controlls" },
    // unselect tile
    h(
      "button",
      {
        class: () =>
          skyPM.selectedTile.subscribe() === null ? "" : "selectable",
        onclick: () => {
          skyPM.unselectTile();
        },
      },
      "unselect",
    ),
    // constellation save
    h(
      "button",
      {
        class: "constellation-save",
        onclick: () => skyPM.saveConstellation(),
      },
      "save constellation",
    ),
  );
}
