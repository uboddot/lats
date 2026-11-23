import { h, mount } from "./laf/index.js";
import { SkyBoard } from "./view/components/board/SkyV.js";
import { SkyPM } from "./representationModel/SkyPM.js";
import { ConstellationsCardsPM } from "./representationModel/ConstellationsCardsPM.js";
import { Game } from "./model/Game.js";
import { ConstellationPanel } from "./view/components/constellaionPanel/ConstellationPanel.js";
import { ConstellationInstructionV } from "./view/components/constellationInstructions/ConstellationInstructionV.js";
import { SkyControlls } from "./view/components/SkyControlls.js";

const game = new Game();
const sky = game.sky;
const skyPM = new SkyPM(sky);
const constellationsCardsPM = new ConstellationsCardsPM(game.constellations);

function App() {
  return h(
    "div",
    { id: "app-layout" },
    ConstellationInstructionV(constellationsCardsPM),
    SkyBoard(skyPM),
    ConstellationPanel(skyPM),
    SkyControlls(skyPM),
  );
}

mount(h(App), document.getElementById("app"));
