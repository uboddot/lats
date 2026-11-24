import { h } from "../../../laf/index.js";
import { linkCSS } from "../util.js";

linkCSS("./settings.css", import.meta.url);

export function Settings() {
  return h(
    "div",
    {
      class: "settings",
    },
    h(
      "button",
      {
        onclick: () => {
          document.documentElement.requestFullscreen();
        },
      },
      "full screen",
    ),
  );
}
