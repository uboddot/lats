import { h } from "../../../laf/index.js";

export function ConstellationPanelEntry(constellation) {
  const setName = () => {
    constellation.name = window.prompt("hi ho");
  };
  constellation.name ?? setName();

  return h(
    "div",
    {
      class: () =>
        constellation.selected.subscribe()
          ? `constellation-panel-entry selected`
          : `constellation-panel-entry`,
      style: `background-color: ${constellation.color}`,
      onmouseover: () => constellation.setHovered(true),
      onmouseleave: () => constellation.setHovered(false),
      onclick: () => constellation.dispatchSelected(),
    },
    constellation.name,
  );
}
