import { GameContext } from "../../../contexts.js";
import { h } from "../../../laf/index.js";
import { linkCSS } from "../util.js";
import { ConstellationPanelEntry } from "./ConstellationPanelEntry.js";

linkCSS("./constellationPanel.css", import.meta.url);

export function ConstellationPanel() {
  const skyPM = GameContext.use().getSkyPM();

  return h("div", { class: "constellation-panel" }, () =>
    skyPM.constellations
      .subscribe()
      .map((constellation) => ConstellationPanelEntry(constellation)),
  );
}
