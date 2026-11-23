import { h, mount } from "./laf/index.js";
import { SkyBoard } from "./view/components/board/SkyV.js";
import { Game } from "./model/Game.js";
import { ConstellationPanel } from "./view/components/constellaionPanel/ConstellationPanel.js";
import { ConstellationInstructionV } from "./view/components/constellationInstructions/ConstellationInstructionV.js";
import { SkyControlls } from "./view/components/SkyControlls.js";
import { GamePM } from "./representationModel/GamePM.js";

const game = new Game();
const gamePM = new GamePM(new Game());

function App() {
  return h(
    "div",
    { id: "app-layout" },
    ConstellationInstructionV(gamePM.getConstellationsCardsPM()),
    SkyBoard(gamePM.getSkyPM()),
    ConstellationPanel(gamePM.getSkyPM()),
    SkyControlls(gamePM.getSkyPM()),
  );
}

mount(h(App), document.getElementById("app"));
