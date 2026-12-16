import { currentTheme, bluePoints, orangePoints } from "./score";
import { displayCodeFinalScore, displayFoodScore } from "./templates";

/**
 * Renders the final score using the template for the selected theme.
 */
export function generateFinalScore(): void {
  const wrapper = document.querySelector<HTMLElement>(".score__wrapper");
  if (!wrapper) return;
  wrapper.innerHTML =
    currentTheme === "food"
      ? `<span role="heading" aria-level="2">Final score</span>${displayFoodScore()}`
      : displayCodeFinalScore(bluePoints, orangePoints);
}
