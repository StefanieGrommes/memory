import { currentTheme, bluePoints, orangePoints } from "./score";
import { displayFoodScore } from "./header";


function codeFinalScore() {
  return `<span>Final score</span>
  <div class="score">
    <div class="score__player score__player--blue">
      <img src="/assets/blue-player-frame.svg" alt="blue player">
      <span>Blue</span><span>${bluePoints}</span>
    </div>
    <div class="score__player score__player--orange">
      <img src="/assets/orange-player-frame.svg" alt="orange player">
      <span>Orange</span><span>${orangePoints}</span>
    </div>
  </div>`;
}


export function generateFinalScore() {
  const wrapper = document.querySelector<HTMLElement>(".score__wrapper");
  if (!wrapper) return;
  wrapper.innerHTML =
    currentTheme === "food"
      ? `<span>Final score</span>${displayFoodScore()}`
      : codeFinalScore();
}