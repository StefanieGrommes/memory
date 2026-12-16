import { currentTheme, bluePoints, orangePoints } from "./score";
import { displayCodeFinalScore, displayFoodScore } from "./templates";

/**
 * Renders the final score using the template for the selected theme.
 */
export function generateFinalScore() {
  const wrapper = document.querySelector<HTMLElement>(".score__wrapper");
  if (!wrapper) return;
  wrapper.innerHTML =
    currentTheme === "food"
      ? `<span>Final score</span>${displayFoodScore()}`
      : displayCodeFinalScore(bluePoints, orangePoints);
}
