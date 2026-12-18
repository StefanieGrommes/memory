import { currentTheme, bluePoints, orangePoints } from "./score";
import {
  displayCodeFinalScore,
  displayFinalScoreHeading,
  displayFoodScore,
} from "./templates";

/**
 * Renders the final score using the template for the selected theme.
 */
export function generateFinalScore(): void {
  const wrapper = document.querySelector<HTMLElement>(".score__wrapper");
  if (!wrapper) return;
  wrapper.innerHTML =
    currentTheme === "food"
      ? `${displayFinalScoreHeading()}${displayFoodScore()}`
      : displayCodeFinalScore(bluePoints, orangePoints);
}
