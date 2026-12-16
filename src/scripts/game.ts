import "../SCSS/pages/_game.scss";
import {loadTheme} from "./theme";
import * as score from "./score"
import { generateHeader } from "./header";

const cardsImg: Record<"code-vibes" | "food", string[]> = {
  "code-vibes": [
    "/assets/card-back-1-code-vibes.svg",
    "/assets/card-back-2-code-vibes.svg",
    "/assets/card-back-3-code-vibes.svg",
    "/assets/card-back-4-code-vibes.svg",
    "/assets/card-back-5-code-vibes.svg",
    "/assets/card-back-6-code-vibes.svg",
    "/assets/card-back-7-code-vibes.svg",
    "/assets/card-back-8-code-vibes.svg",
    "/assets/card-back-9-code-vibes.svg",
    "/assets/card-back-10-code-vibes.svg",
    "/assets/card-back-11-code-vibes.svg",
    "/assets/card-back-12-code-vibes.svg",
    "/assets/card-back-13-code-vibes.svg",
    "/assets/card-back-14-code-vibes.svg",
    "/assets/card-back-15-code-vibes.svg",
    "/assets/card-back-16-code-vibes.svg",
    "/assets/card-back-17-code-vibes.svg",
    "/assets/card-back-18-code-vibes.svg",
  ],
  food: [
    "/assets/card-back-1-food.svg",
    "/assets/card-back-2-food.svg",
    "/assets/card-back-3-food.svg",
    "/assets/card-back-4-food.svg",
    "/assets/card-back-5-food.svg",
    "/assets/card-back-6-food.svg",
    "/assets/card-back-7-food.svg",
    "/assets/card-back-8-food.svg",
    "/assets/card-back-9-food.svg",
    "/assets/card-back-10-food.svg",
    "/assets/card-back-11-food.svg",
    "/assets/card-back-12-food.svg",
    "/assets/card-back-13-food.svg",
    "/assets/card-back-14-food.svg",
    "/assets/card-back-15-food.svg",
    "/assets/card-back-16-food.svg",
    "/assets/card-back-17-food.svg",
    "/assets/card-back-18-food.svg",
  ],
};
const fieldRef = document.getElementById("field");
const main = document.querySelector("main");
const dialog = document.getElementById("exit-dialog") as HTMLDialogElement;
const backBtn = document.getElementById("back-to-game-btn") as HTMLButtonElement;
const quitGameBtn = document.getElementById("quit-game-btn") as HTMLButtonElement;
let currentPlayerImg: HTMLImageElement | null = null;
let currentPlayerImgWrapper: HTMLElement | null = null;
let isLocked: boolean = false;
let openCards: HTMLButtonElement[] = [];
window.addEventListener("load", init);
let matchedPairs: number = 0;

async function init() {
  score.getSessionData();
  await loadTheme();
  addDialogButtonBorders();
  generateCards(score.pairCount);
  generateHeader();
  currentPlayerImg = document.querySelector<HTMLImageElement>(
    ".current-player img",
  );
  currentPlayerImgWrapper = document.querySelector<HTMLElement>(
    ".current-player__img-wrapper",
  );
  if (score.currentTheme === "food" && currentPlayerImgWrapper) {
  currentPlayerImgWrapper.style.backgroundColor =
    score.currentPlayer === "orange"
      ? "rgba(234, 105, 0, 1)"
      : "rgba(9, 127, 197, 1)";
}
  score.changeScoreCount();
  shuffleCards();
  flipCard();
  showExitDialog();
}


function generateCards(pairCount: number) {
  if (!fieldRef) return;
  const images = cardsImg[score.currentTheme].slice(0, pairCount); //mache ein neues Array, das von index 0 bis inkl. index paircount-1  geht
  const deck = [...images, ...images]; // alle karten 2 mal nehmen
  if (pairCount > 8) {
    if (!fieldRef) return;
    fieldRef.style.gap = "6px";
  } else {
    if (!main) return;
    main.style.width = "644px";
  }
  fieldRef.innerHTML = "";
  const borderHtml =
  score.currentTheme === "food"
    ? `<div class="card__outer-border hidden"><img src="/assets/food-match-card-border.svg" alt="orange border"></div>`
    : "";
  for (const img of deck) {
    fieldRef.innerHTML += `<button type="button" class="card">${borderHtml}
    <div class="card__inner">
        <div class="card__face"><img src="/assets/card-front-${score.currentTheme}.svg" alt="card-front-face"></div>
        <div class="card__face card__face--back"><img src="${img}" alt="card-back-face"></div>
    </div>
    </button>`;
  }
}


function shuffleCards() {
  if (!fieldRef) return;
  const cards = Array.from(fieldRef.children); //array aus den Kindelementen von #field
  while (cards.length) {
    const newIndex = Math.floor(Math.random() * cards.length); // für die länge des cards arrays: neuer index generieren
    fieldRef.appendChild(cards.splice(newIndex, 1)[0]); // neues Child machen, an der stelle new index eine karte entfernen und beim [0] zurückgeben
  }
}

function flipCard() {
  if (!fieldRef) return;
  fieldRef.addEventListener("click", (turn) => {
    const currentFlippedcard = (turn.target as HTMLElement).closest(
      ".card",
    ) as HTMLButtonElement;
    if (!currentFlippedcard || isLocked) return;
    if (currentFlippedcard.classList.contains("is-flipped")) return;
    currentFlippedcard.classList.add("is-flipped");
    openCards.push(currentFlippedcard);
    if (openCards.length === 2) checkMatches();
  });
}

function getSrc(currentFlippedcard: HTMLElement) {
  return currentFlippedcard.querySelector<HTMLImageElement>(
    ".card__face--back img",
  )?.src;
}

function checkMatches() {
  const first = openCards[0];
  const second = openCards[1];
  openCards = [];
  if (getSrc(first) === getSrc(second)) {
  first.classList.add("is-matched");
  second.classList.add("is-matched");
  if (score.currentTheme === "food") {
    first.querySelector(".card__outer-border")?.classList.remove("hidden");
    second.querySelector(".card__outer-border")?.classList.remove("hidden");
  }
  matchedPairs++;
  score.calculatePoints();
  score.changeScoreCount();
  if (matchedPairs == score.pairCount) redirectToGameOver();
  return;
}
  isLocked = true;
  setTimeout(() => {
    first.classList.remove("is-flipped");
    second.classList.remove("is-flipped");
    isLocked = false;
  }, 2000);
  setTimeout(() => {
    changePlayer();
  }, 2500);
}

function changePlayer() {
  if (!currentPlayerImg) return;
  const food = score.currentTheme === "food";
  if (food && !currentPlayerImgWrapper) return;
  switch (score.currentPlayer) {
    case "blue":
      score.setCurrentPlayer("orange");
      if (food) {
        currentPlayerImgWrapper!.style.backgroundColor = "rgba(234, 105, 0, 1)";
      } else {
        currentPlayerImg.src = "/assets/orange-player-frame.svg";
      }
      break;
    case "orange":
       score.setCurrentPlayer("blue");
      if (food) {
        currentPlayerImgWrapper!.style.backgroundColor = "rgba(9, 127, 197, 1)";
      } else {
        currentPlayerImg.src = "/assets/blue-player-frame.svg";
      }
      break;
  }
}


function redirectToGameOver() {
  setTimeout(() => {
   window.location.href = "./game-over.html";
   }, 2000);

}

function showExitDialog() {
  const exitBtn = document.getElementById("exit-btn") as HTMLButtonElement;
  if (exitBtn) {
    exitBtn.addEventListener("click", () => dialog.showModal());
}
  if (backBtn) {
    backBtn.addEventListener("click", () => dialog.close());
}
enableExitGame();
}

function addDialogButtonBorders() {
  if (score.currentTheme !== "food") return;
  backBtn.insertAdjacentHTML(
    "afterbegin",
    `<div class="dialog-btn__border"><img src="/assets/food-dialog-back-border.svg" alt="border orange"></div>`,
  );
  quitGameBtn.insertAdjacentHTML(
    "afterbegin",
    `<div class="dialog-btn__border"><img src="/assets/food-exit-btn-border.svg" alt="border orange"></div>`,
  );
}

function enableExitGame() {
  if (quitGameBtn) {
    quitGameBtn.addEventListener("click", () => {
      dialog.close();
      sessionStorage.clear();
      window.location.href = "./game-settings.html";
    });
  }
}
