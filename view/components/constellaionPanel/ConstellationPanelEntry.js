import { h } from "../../../laf/index.js";

export function ConstellationPanelEntry(constellation) {
  const setName = () => {
    constellation.name = window.prompt("hi ho");
  };

  constellation.name ?? setName();

  return h(
    "div",
    {
      class: "constellation-panel-entry",
      style: `background-color: ${constellation.color}`,
    },
    constellation.name,
  );
}
