import "./SCSS/main.scss";

const primaryBtn = document.querySelector(".button--primary");
window.addEventListener("load", init);

/**
 * Initializes the welcome page.
 */
function init() {
  sessionStorage.clear();
  changeBtnElements();
  redirectToSettings();
}

/**
 * Updates the primary button arrow while hovering.
 */
function changeBtnElements() {
  const arrowImg = document.getElementById(
    "arrow-img",
  ) as HTMLImageElement | null;
  if (primaryBtn && arrowImg) {
    primaryBtn.addEventListener("mouseover", () => {
      arrowImg.src = "./assets/arrow-for-btn-hover.svg";
    });
    primaryBtn.addEventListener("mouseleave", () => {
      arrowImg.src = "./assets/arrow-for-btn.svg";
    });
  }
}

/**
 * Redirects the player from the welcome page to the settings page.
 */
function redirectToSettings() {
  if (primaryBtn) {
    primaryBtn.addEventListener("click", () => {
      location.href = "./pages/game-settings.html";
    });
  }
}
