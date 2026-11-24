import { h, mount, Provider } from "./laf/index.js";
import { SkyBoard } from "./view/components/board/SkyV.js";
import { Game } from "./model/Game.js";
import { ConstellationPanel } from "./view/components/constellaionPanel/ConstellationPanel.js";
import { ConstellationInstructionV } from "./view/components/constellationInstructions/ConstellationInstructionV.js";
import { SkyControlls } from "./view/components/SkyControlls.js";
import { GamePM } from "./representationModel/GamePM.js";
import { GameContext } from "./contexts.js";
import { Settings } from "./view/components/settings/Settings.js";

const gamePM = new GamePM(new Game());

function App() {
  return h(
    Provider, // Game Context Provider
    { context: GameContext, value: gamePM },
    h(
      "div",
      { id: "app-layout" },
      h(ConstellationInstructionV),
      h(SkyBoard),
      h(ConstellationPanel),
      h(SkyControlls),
      h(Settings),
    ),
  );
}

mount(h(App), document.getElementById("app"));
