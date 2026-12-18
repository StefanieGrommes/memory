import { loadTheme } from "./theme";
import * as score from "./score";
import { generateHeader } from "./header";
import {
  displayCard,
  displayDialogBackBorder,
  displayDialogExitBorder,
} from "./templates";

const cardsImg: Record<"code-vibes" | "food", string[]> = {
  "code-vibes": [
    "../assets/card-back-1-code-vibes.svg",
    "../assets/card-back-2-code-vibes.svg",
    "../assets/card-back-3-code-vibes.svg",
    "../assets/card-back-4-code-vibes.svg",
    "../assets/card-back-5-code-vibes.svg",
    "../assets/card-back-6-code-vibes.svg",
    "../assets/card-back-7-code-vibes.svg",
    "../assets/card-back-8-code-vibes.svg",
    "../assets/card-back-9-code-vibes.svg",
    "../assets/card-back-10-code-vibes.svg",
    "../assets/card-back-11-code-vibes.svg",
    "../assets/card-back-12-code-vibes.svg",
    "../assets/card-back-13-code-vibes.svg",
    "../assets/card-back-14-code-vibes.svg",
    "../assets/card-back-15-code-vibes.svg",
    "../assets/card-back-16-code-vibes.svg",
    "../assets/card-back-17-code-vibes.svg",
    "../assets/card-back-18-code-vibes.svg",
  ],
  food: [
    "../assets/card-back-1-food.svg",
    "../assets/card-back-2-food.svg",
    "../assets/card-back-3-food.svg",
    "../assets/card-back-4-food.svg",
    "../assets/card-back-5-food.svg",
    "../assets/card-back-6-food.svg",
    "../assets/card-back-7-food.svg",
    "../assets/card-back-8-food.svg",
    "../assets/card-back-9-food.svg",
    "../assets/card-back-10-food.svg",
    "../assets/card-back-11-food.svg",
    "../assets/card-back-12-food.svg",
    "../assets/card-back-13-food.svg",
    "../assets/card-back-14-food.svg",
    "../assets/card-back-15-food.svg",
    "../assets/card-back-16-food.svg",
    "../assets/card-back-17-food.svg",
    "../assets/card-back-18-food.svg",
  ],
};
const fieldRef = document.getElementById("field");
const main = document.querySelector("main");
const dialog = document.getElementById("exit-dialog") as HTMLDialogElement;
const backBtn = document.getElementById(
  "back-to-game-btn",
) as HTMLButtonElement;
const quitGameBtn = document.getElementById(
  "quit-game-btn",
) as HTMLButtonElement;
let currentPlayerImg: HTMLImageElement | null = null;
let currentPlayerImgWrapper: HTMLElement | null = null;
let isLocked: boolean = false;
let openCards: HTMLButtonElement[] = [];
let matchedPairs: number = 0;

window.addEventListener("load", init);

/**
 * Initializes the game board, theme, cards, and controls.
 *
 * @returns A promise that resolves after initialization completes.
 */
async function init(): Promise<void> {
  score.getSessionData();
  await loadTheme();
  addDialogButtonBorders();
  generateCards(score.pairCount);
  generateHeader();
  cachePlayerElements();
  updateFoodPlayerIndicator();
  score.changeScoreCount();
  shuffleCards();
  flipCard();
  showExitDialog();
}

/**
 * Caches the current-player image elements used during the game.
 */
function cachePlayerElements(): void {
  currentPlayerImg = document.querySelector<HTMLImageElement>(
    ".current-player img",
  );
  currentPlayerImgWrapper = document.querySelector<HTMLElement>(
    ".current-player__img-wrapper",
  );
}

/**
 * Applies the initial food-theme background to the current-player indicator.
 */
function updateFoodPlayerIndicator(): void {
  if (score.currentTheme === "food" && currentPlayerImgWrapper) {
    currentPlayerImgWrapper.style.backgroundColor =
      score.currentPlayer === "orange"
        ? "rgba(234, 105, 0, 1)"
        : "rgba(9, 127, 197, 1)";
  }
}

/**
 * Generates the memory card grid for the current pair count.
 *
 * @param pairCount - Number of matching card pairs to generate.
 */
function generateCards(pairCount: number): void {
  if (!fieldRef) return;
  const images = cardsImg[score.currentTheme].slice(0, pairCount);
  const deck = [...images, ...images];
  if (!configureGameField(pairCount, fieldRef)) return;
  fieldRef.innerHTML = "";
  for (const img of deck) {
    fieldRef.innerHTML += displayCard(img, score.currentTheme);
  }
}

/**
 * Configures the game field layout for the selected pair count.
 *
 * @param pairCount - Number of matching card pairs to display.
 * @param field - Element containing the cards.
 * @returns Whether the layout was configured successfully.
 */
function configureGameField(pairCount: number, field: HTMLElement): boolean {
  field.classList.toggle("field--six-columns", pairCount > 8);
  if (pairCount > 8) {
    field.style.gap = "0.375rem";
    return true;
  }
  if (!main) return false;
  main.style.width = "40.25rem";
  return true;
}

/**
 * Randomly shuffles the cards in the game field.
 */
function shuffleCards(): void {
  if (!fieldRef) return;
  const cards = Array.from(fieldRef.children);
  while (cards.length) {
    const newIndex = Math.floor(Math.random() * cards.length);
    fieldRef.appendChild(cards.splice(newIndex, 1)[0]);
  }
}

/**
 * Registers the card click listener and tracks flipped cards.
 */
function flipCard(): void {
  if (!fieldRef) return;
  fieldRef.addEventListener("click", (turn): void => {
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

/**
 * Gets the image source of a flipped card.
 *
 * @param currentFlippedcard - Card element to inspect.
 * @returns The card-back image source, or `undefined` if none is found.
 */
function getSrc(currentFlippedcard: HTMLElement): string | undefined {
  return currentFlippedcard.querySelector<HTMLImageElement>(
    ".card__face--back img",
  )?.src;
}

/**
 * Checks whether the two currently open cards match.
 */
function checkMatches(): void {
  const first = openCards[0];
  const second = openCards[1];
  openCards = [];
  if (getSrc(first) === getSrc(second)) {
    handleMatch(first, second);
    return;
  }
  handleMismatch(first, second);
}

/**
 * Processes a successful pair match.
 *
 * @param first - First selected card.
 * @param second - Second selected card.
 */
function handleMatch(
  first: HTMLButtonElement,
  second: HTMLButtonElement,
): void {
  setInterval(() => {
    first.classList.add("is-matched");
    second.classList.add("is-matched");
    if (score.currentTheme === "food") revealFoodBorders(first, second);
  }, 1000);
  matchedPairs++;
  score.calculatePoints();
  score.changeScoreCount();
  if (matchedPairs == score.pairCount) redirectToGameOver();
}

/**
 * Reveals the outer borders of matched food-theme cards.
 *
 * @param first - First matched card.
 * @param second - Second matched card.
 */
function revealFoodBorders(
  first: HTMLButtonElement,
  second: HTMLButtonElement,
): void {
  first.querySelector(".card__outer-border")?.classList.remove("hidden");
  second.querySelector(".card__outer-border")?.classList.remove("hidden");
}

/**
 * Processes unmatched cards and schedules the next player change.
 *
 * @param first - First selected card.
 * @param second - Second selected card.
 */
function handleMismatch(
  first: HTMLButtonElement,
  second: HTMLButtonElement,
): void {
  isLocked = true;
  setTimeout((): void => {
    first.classList.remove("is-flipped");
    second.classList.remove("is-flipped");
    isLocked = false;
  }, 2000);
  setTimeout((): void => {
    changePlayer();
  }, 2500);
}

/**
 * Changes the active player and updates its visual indicator.
 */
function changePlayer(): void {
  if (!currentPlayerImg) return;
  const food = score.currentTheme === "food";
  if (food && !currentPlayerImgWrapper) return;
  const nextPlayer = score.currentPlayer === "blue" ? "orange" : "blue";
  score.setCurrentPlayer(nextPlayer);
  updatePlayerIndicator(nextPlayer, food);
}

/**
 * Updates the current-player indicator for the selected theme.
 *
 * @param player - New active player.
 * @param food - Whether the food theme is active.
 */
function updatePlayerIndicator(player: "orange" | "blue", food: boolean): void {
  if (food) {
    const color =
      player === "orange" ? "rgba(234, 105, 0, 1)" : "rgba(9, 127, 197, 1)";
    currentPlayerImgWrapper!.style.backgroundColor = color;
  } else {
    currentPlayerImg!.src = `../assets/${player}-player-frame.svg`;
  }
}

/**
 * Redirects to the game-over page after a short delay.
 */
function redirectToGameOver(): void {
  setTimeout((): void => {
    window.location.href = "./game-over.html";
  }, 2000);
}

/**
 * Opens and closes the exit dialog and enables its quit action.
 */
function showExitDialog(): void {
  const exitBtn = document.getElementById("exit-btn") as HTMLButtonElement;
  if (exitBtn) {
    exitBtn.addEventListener("click", (): void => dialog.showModal());
  }
  if (backBtn) {
    backBtn.addEventListener("click", (): void => dialog.close());
  }
  enableExitGame();
}

/**
 * Adds decorative borders to the exit dialog buttons for the food theme.
 */
function addDialogButtonBorders(): void {
  if (score.currentTheme !== "food") return;
  backBtn.insertAdjacentHTML("afterbegin", displayDialogBackBorder());
  quitGameBtn.insertAdjacentHTML("afterbegin", displayDialogExitBorder());
}

/**
 * Adds the quit-game behavior to the exit dialog button.
 */
function enableExitGame(): void {
  if (quitGameBtn) {
    quitGameBtn.addEventListener("click", (): void => {
      dialog.close();
      sessionStorage.clear();
      window.location.href = "./game-settings.html";
    });
  }
}
