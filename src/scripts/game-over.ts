import { loadTheme } from "./theme";
import { getSessionData, changeScoreCount, currentTheme } from "./score";
import { generateFinalScore } from "./final-score";
import '../SCSS/pages/_game-over.scss';

window.addEventListener("load", init);

async function init() {
  getSessionData();
  await loadTheme();
  generateGameOverLetter();
  generateFinalScore();
  changeScoreCount();
  redirectToWin();
}

function redirectToWin() {
  const blue = Number(sessionStorage.getItem("bluePoints"));
  const orange = Number(sessionStorage.getItem("orangePoints"));
  setTimeout(() => {
    window.location.href = blue === orange ? "./draw.html" : "./winner.html";
  }, 3000);
}

function generateGameOverLetter() {
  const letterWrapper = document.querySelector(".game-over-letter") as HTMLElement;
  letterWrapper.innerHTML = "";
  if (currentTheme === "food") {
    letterWrapper.innerHTML += `<h1>GAME OVER</h1>`
  } else {
  letterWrapper.innerHTML += `<img src="/assets/game-over-letter-green.svg" alt="game over letter" class="game-over-letter--green">
    <img src="/assets/game-over-letter-white.svg" alt="game over letter shadow" class="game-over-letter--white">`
}
}
