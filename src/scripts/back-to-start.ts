import { currentTheme } from "./score";

export function backToStart() {
  const btn = document.getElementById("back-to-start-btn");
  if (!btn) return;
  if (currentTheme === "food") {
    const label = btn.querySelector("span");
    if (label) label.textContent = "HOME";
    btn.insertAdjacentHTML("afterbegin",
      `<img src="/assets/food-dialog-back-border.svg" alt="">`);
  }
  btn.addEventListener("click", () => {
    sessionStorage.clear();
    window.location.href = "./game-settings.html";
  });
}