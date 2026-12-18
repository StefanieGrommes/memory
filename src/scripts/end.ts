import { loadTheme } from "./theme";
import * as score from "./score";
import { backToStart } from "./back-to-start";
import { displayConfetti } from "./templates";

const winnerImg = document.querySelector(
  ".winner__img img",
) as HTMLImageElement;
const winnerAvatarText = document.getElementById(
  "winner-avatar-text",
) as HTMLHeadingElement;
const header = document.querySelector("header") as HTMLHeadElement;
const main = document.querySelector("main") as HTMLElement;

if (sessionStorage.getItem("theme") !== "Foods theme") {
  header.innerHTML = displayConfetti();
}

window.addEventListener("load", init);

/**
 * Initializes the winner page and loads the selected theme.
 *
 * @returns A promise that resolves after initialization completes.
 */
async function init(): Promise<void> {
  showWinner();
  score.getSessionData();
  await loadTheme();
  main.style.visibility = "visible";
  backToStart();
}

/**
 * Displays the winning player's image and name.
 */
function showWinner(): void {
  const food = sessionStorage.getItem("theme") === "Foods theme";
  const blue = Number(sessionStorage.getItem("bluePoints"));
  const orange = Number(sessionStorage.getItem("orangePoints"));
  if (!winnerImg || !winnerAvatarText) return;
  if (blue > orange) showBlueWinner(food);
  else showOrangeWinner(food);
}

/**
 * Displays the blue player as the winner.
 *
 * @param food - Whether the food theme is active.
 */
function showBlueWinner(food: boolean): void {
  winnerImg.src = food
    ? "../assets/food-chess-pawn-blue.svg"
    : "../assets/code-chess-pawn-blue.svg";
  winnerAvatarText.textContent = food ? "Blue Player" : "BLUE PLAYER";
  winnerAvatarText.style.color = food
    ? "rgba(164, 82, 18, 1)"
    : "rgba(43, 177, 255, 1)";
}

/**
 * Displays the orange player as the winner.
 *
 * @param food - Whether the food theme is active.
 */
function showOrangeWinner(food: boolean): void {
  winnerImg.src = food
    ? "../assets/food-chess-pawn-orange.svg"
    : "../assets/code-chess-pawn-orange.svg";
  winnerAvatarText.textContent = food ? "Orange Player" : "ORANGE PLAYER";
  winnerAvatarText.style.color = food
    ? "rgba(164, 82, 18, 1)"
    : "rgba(245, 142, 57, 1)";
}
