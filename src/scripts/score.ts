export let bluePoints: number;
export let orangePoints: number;
export let currentPlayer: string | null = null;
export let pairCount: number = 0;
export let myPlayer: string | null = null;
export let theme: string | null = null;
export let currentTheme = "code-vibes" as "code-vibes" | "food";

export function getSessionData() {
  bluePoints = Number(sessionStorage.getItem("bluePoints"));
  orangePoints = Number(sessionStorage.getItem("orangePoints"));
  myPlayer = sessionStorage.getItem("myPlayer");
  pairCount = Number(sessionStorage.getItem("pairCount")) || 8; //fallback 8 wenn man direkt game.html eingibt
  theme = sessionStorage.getItem("theme");
  currentTheme =
    sessionStorage.getItem("theme") === "Foods theme" ? "food" : "code-vibes";
  if (!myPlayer) return;
currentPlayer = sessionStorage.getItem("currentPlayer");
}

export function setCurrentPlayer(current: string) {
  currentPlayer = current;
  sessionStorage.setItem("currentPlayer", current);
}

export function calculatePoints() {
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

export function changeScoreCount() {
  let orangeScore = sessionStorage.getItem("orangePoints");
  let blueScore = sessionStorage.getItem("bluePoints");
  const scoreOrangeSpan = document.getElementById("score-orange");
  const blueScoreSpan = document.getElementById("score-blue");
  if (!scoreOrangeSpan || !blueScoreSpan) return;
  scoreOrangeSpan.textContent = orangeScore;
  blueScoreSpan.textContent = blueScore;
}

