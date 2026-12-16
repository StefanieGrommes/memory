import { loadTheme } from "./theme";
import { getSessionData, changeScoreCount, currentTheme } from "./score";
import { generateFinalScore } from "./final-score";
import { displayGameOverLetter } from "./templates";

window.addEventListener("load", init);

/**
 * Initializes the game-over page and loads the final game state.
 *
 * @returns A promise that resolves after initialization completes.
 */
async function init() {
  getSessionData();
  await loadTheme();
  generateGameOverLetter();
  generateFinalScore();
  changeScoreCount();
  redirectToWin();
}

/**
 * Redirects to the draw or winner page after showing the game-over result.
 */
function redirectToWin() {
  const blue = Number(sessionStorage.getItem("bluePoints"));
  const orange = Number(sessionStorage.getItem("orangePoints"));
  setTimeout(() => {
    window.location.href = blue === orange ? "./draw.html" : "./winner.html";
  }, 3000);
}

/**
 * Renders the game-over letter for the selected theme.
 */
function generateGameOverLetter() {
  const letterWrapper = document.querySelector(
    ".game-over-letter",
  ) as HTMLElement | null;
  if (!letterWrapper) return;
  letterWrapper.innerHTML = "";
  letterWrapper.innerHTML = displayGameOverLetter(currentTheme);
}
