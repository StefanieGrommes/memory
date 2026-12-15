import "../SCSS/pages/_end.scss";
import {loadTheme} from "./theme";
import * as score from "./score"

let myPlayer:string|null = null;
 let orangePoints:number = 0;
let bluePoints:number = 0;
const winnerImg = document.querySelector(".winner__img img") as HTMLImageElement;
const winnerAvatarText = document.getElementById("winner-avatar-text") as HTMLHeadingElement;
const header = document.querySelector("header") as HTMLHeadElement;
const main = document.querySelector("main") as HTMLElement;

if (sessionStorage.getItem("theme") !== "Foods theme") {
  header.innerHTML = `<img src="/assets/confetti.svg" alt="confetti" id="confetti">`;
}

window.addEventListener("load", init);

async function init() {
  showWinner();
  score.getSessionData();
  await loadTheme();
  main.style.visibility = "visible";
  backToStart();
}

function getSessionData() {
 myPlayer = sessionStorage.getItem("myPlayer");
    orangePoints = Number(sessionStorage.getItem("orangePoints"));
    bluePoints = Number(sessionStorage.getItem("bluePoints"));
}

function showWinner() {
  const food = sessionStorage.getItem("theme") === "Foods theme";
  const blue = Number(sessionStorage.getItem("bluePoints"));
  const orange = Number(sessionStorage.getItem("orangePoints"));
  if (!winnerImg || !winnerAvatarText) return;
  if (blue > orange) {
    winnerImg.src =  food ? "/assets/food-chess-pawn-blue.svg" : "/assets/code-chess-pawn-blue.svg";
    winnerAvatarText.textContent = food ? "Blue Player" : "BLUE PLAYER";
    winnerAvatarText.style.color = food ? "rgba(164, 82, 18, 1))" : "rgba(43, 177, 255, 1)";
  } else {
    winnerImg.src =  food ? "/assets/food-chess-pawn-orange.svg" : "/assets/code-chess-pawn-orange.svg"
    winnerAvatarText.textContent = food ? "Orange Player" : "ORANGE PLAYER";
    winnerAvatarText.style.color = food ? "rgba(164, 82, 18, 1)" : "rgba(245, 142, 57, 1)";
  }
}

function backToStart() {
  const backToStartBtn = document.getElementById("back-to-start-btn") as HTMLButtonElement | null;
  if (!backToStartBtn) return;
  if (score.currentTheme === "food") {
    const label = backToStartBtn.querySelector("span");
    if (label) label.textContent = "HOME";
  }
  backToStartBtn.addEventListener("click", () => {
    sessionStorage.clear();
    window.location.href = "./game-settings.html";
  });
}