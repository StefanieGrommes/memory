import "./SCSS/main.scss";

const secondaryBtn = document.querySelector(".button--secondary");
window.addEventListener("load", init);

function init() {
  changeBtnElements();
  redirectToSettings();
}

function changeBtnElements() {
  const arrowImg = document.getElementById(
    "arrow-img",
  ) as HTMLImageElement | null;
  if (secondaryBtn && arrowImg) {
    secondaryBtn.addEventListener("mouseover", () => {
      arrowImg.src = "./assets/arrow-for-btn-hover.svg";
    });
    secondaryBtn.addEventListener("mouseleave", () => {
      arrowImg.src = "./assets/arrow-for-btn.svg";
    });
  }
}

function redirectToSettings() {
  if (secondaryBtn) {
    secondaryBtn.addEventListener("click", () => {
      location.href = "./pages/game-settings.html";
    });
  }
}
