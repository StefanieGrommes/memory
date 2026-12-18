import { loadTheme } from "./theme";
import { currentTheme, getSessionData } from "./score";
import { backToStart } from "./back-to-start";
import { displayDrawLetter } from "./templates";

const drawContainer = document.querySelector(".draw__container") as HTMLElement;
const scale = document.querySelector(".draw__img img") as HTMLImageElement;
const homeBtnText = document.querySelector(
  "#back-to-start-btn span",
) as HTMLSpanElement;
window.addEventListener("load", init);

/**
 * Initializes the draw page and loads the selected theme.
 *
 * @returns A promise that resolves after initialization completes.
 */
async function init(): Promise<void> {
  getSessionData();
  await loadTheme();
  renderImages();
  backToStart();
}

/**
 * Renders the draw message and theme-specific scale icon.
 */
function renderImages(): void {
  if (!drawContainer) return;
  if (!homeBtnText) return;
  if (currentTheme === "code-vibes") {
    scale.src = "../assets/code-scale-icon.svg";
  } else {
    scale.src = "../assets/food-scale-icon.svg";
  }
  drawContainer.innerHTML += displayDrawLetter(currentTheme);
}
