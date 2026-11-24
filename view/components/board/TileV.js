import { h } from "../../../laf/index.js";
import { StarV } from "./StarV.js";
import { linkCSS } from "../util.js";

linkCSS("./tile.css", import.meta.url);

export function TileV(t) {
  return h(
    "div",
    {
      class: "tile",
      onmouseenter: () => t.hover(),
      onmouseleave: () => t.unhover(),
      onclick: (e) => t.select(e.ctrlKey),
      style: `--col: ${t.gridColumn}; --row: ${t.gridRow};`,
    },
    StarV(t.star),
  );
}
