export let bluePoints: number;
export let orangePoints: number;
export let currentPlayer: string | null = null;
export let pairCount: number = 0;
export let myPlayer: string | null = null;
export let theme: string | null = null;
export let currentTheme = "code-vibes" as "code-vibes" | "food";

/**
 * Loads all game values from session storage.
 *
 * @remarks
 * Falls back to an eight-pair board if no pair count is stored.
 */
export function getSessionData(): void {
  bluePoints = Number(sessionStorage.getItem("bluePoints"));
  orangePoints = Number(sessionStorage.getItem("orangePoints"));
  myPlayer = sessionStorage.getItem("myPlayer");
  pairCount = Number(sessionStorage.getItem("pairCount")) || 8;
  theme = sessionStorage.getItem("theme");
  currentTheme =
    sessionStorage.getItem("theme") === "Foods theme" ? "food" : "code-vibes";
  if (!myPlayer) return;
  currentPlayer = sessionStorage.getItem("currentPlayer");
}

/**
 * Sets and persists the current player.
 *
 * @param current - Player identifier, either `blue` or `orange`.
 */
export function setCurrentPlayer(current: string): void {
  currentPlayer = current;
  sessionStorage.setItem("currentPlayer", current);
}

/**
 * Increases the score of the player who found the matching pair.
 */
export function calculatePoints(): void {
  let currentPlayer = sessionStorage.getItem("currentPlayer");
  switch (currentPlayer) {
    case "blue":
      bluePoints += 1;
      sessionStorage.setItem("bluePoints", String(bluePoints));
      break;
    case "orange":
      orangePoints += 1;
      sessionStorage.setItem("orangePoints", String(orangePoints));
      break;
  }
}

/**
 * Updates the score elements displayed in the page header.
 */
export function changeScoreCount(): void {
  let orangeScore = sessionStorage.getItem("orangePoints");
  let blueScore = sessionStorage.getItem("bluePoints");
  const scoreOrangeSpan = document.getElementById("score-orange");
  const blueScoreSpan = document.getElementById("score-blue");
  if (!scoreOrangeSpan || !blueScoreSpan) return;
  scoreOrangeSpan.textContent = orangeScore;
  blueScoreSpan.textContent = blueScore;
}
