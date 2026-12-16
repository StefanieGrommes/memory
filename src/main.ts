import "./SCSS/main.scss";

const primaryBtn = document.querySelector(".button--primary");
window.addEventListener("load", init);

/**
 * Initializes the welcome page.
 */
function init(): void {
  sessionStorage.clear();
  changeBtnElements();
  redirectToSettings();
}

/**
 * Updates the primary button arrow while hovering.
 */
function changeBtnElements(): void {
  const arrowImg = document.getElementById(
    "arrow-img",
  ) as HTMLImageElement | null;
  if (primaryBtn && arrowImg) {
    primaryBtn.addEventListener("mouseover", (): void => {
      arrowImg.src = "./assets/arrow-for-btn-hover.svg";
    });
    primaryBtn.addEventListener("mouseleave", (): void => {
      arrowImg.src = "./assets/arrow-for-btn.svg";
    });
  }
}

/**
 * Redirects the player from the welcome page to the settings page.
 */
function redirectToSettings(): void {
  if (primaryBtn) {
    primaryBtn.addEventListener("click", (): void => {
      location.href = "./pages/game-settings.html";
    });
  }
}
