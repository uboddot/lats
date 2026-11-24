import { h } from "../../../laf/index.js";
import { TileV } from "./TileV.js";
import { linkCSS } from "../util.js";
import { DrawingConstellationV } from "./DrawingConstellationV.js";
import { ConstellationV } from "./ConstellationV.js";
import { GameContext } from "../../../contexts.js";

linkCSS("./sky.css", import.meta.url);

export function SkyBoard() {
  const skyPM = GameContext.use().getSkyPM();
  return h("div", { class: "board" }, SkyV(skyPM));
}

export function SkyV(skyPM) {
  return h(
    "div",
    {
      class: "sky",
      style: `--cols: ${skyPM.columns}; --rows: ${skyPM.rows};`,
      onmousemove: (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        skyPM.cursor.moveTo(
          ((e.clientX - r.left) / r.width) * skyPM.columns,
          ((e.clientY - r.top) / r.height) * skyPM.rows,
        );
      },
      tabindex: 0,
      onkeydown: (e) => {
        if (e.key === "Escape") {
          console.log("escape down");
          skyPM.unselectTile();
        }
      },
      onmouseleave: () => skyPM.cursor.leave(),
    },
    skyPM.tiles.map((t) => TileV(t)),
    DrawingConstellationV(skyPM),
    ConstellationV(skyPM),
  );
}
