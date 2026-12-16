import "../SCSS/pages/_draw.scss";
import {loadTheme} from "./theme";
import {currentTheme, getSessionData} from "./score";
import { backToStart } from "./back-to-start";

const drawContainer = document.querySelector(".draw__container") as HTMLElement;
const scale = document.querySelector(".draw__img img") as HTMLImageElement;
const homeBtnText = document.querySelector("#back-to-start-btn span") as HTMLSpanElement;
window.addEventListener("load", init);

async function init() {
  getSessionData();
  await loadTheme();
  renderImages();
  backToStart();
}

function renderImages() {
    if (!drawContainer) return;
    if (!homeBtnText) return;
    if (currentTheme === "code-vibes") {
        drawContainer.innerHTML += `<img src="/assets/draw-letter-green.svg">`;
        scale.src = "/assets/code-scale-icon.svg";
    } else {
        drawContainer.innerHTML +=`<h1> DRAW </h1>`;
        scale.src = "/assets/food-scale-icon.svg";
    }
}
