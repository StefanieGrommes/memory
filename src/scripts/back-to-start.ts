import { currentTheme } from "./score";
import { displayFoodBackButtonBorder } from "./templates";

/**
 * Configures the back-to-start button and its click behavior.
 */
export function backToStart(): void {
  const btn = document.getElementById("back-to-start-btn");
  if (!btn) return;
  if (currentTheme === "food") {
    const label = btn.querySelector("span");
    if (label) label.textContent = "HOME";
    btn.insertAdjacentHTML(
      "afterbegin",
      displayFoodBackButtonBorder(),
    );
  }
  btn.addEventListener("click", (): void => {
    sessionStorage.clear();
    window.location.href = "./game-settings.html";
  });
}
