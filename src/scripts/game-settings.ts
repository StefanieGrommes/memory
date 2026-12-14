import "../SCSS/pages/_game-settings.scss";

const BULLET = "/assets/ul-bullet-default.svg";
const BULLET_SELECTED = "/assets/ul-bullet-selected.svg";
const CODE_VIBES_IMG = "/assets/code-vibes-theme.svg";
const FOOD_THEME_IMG = "/assets/food-theme.svg";
let bluePoints: string = "0";
let orangePoints: string = "0";

window.addEventListener("load", init);

function init() {
  findSelectedTheme();
  setScore();
}

function findSelectedTheme() {
  const settingsComponent = document.querySelectorAll(".settings-component");
  settingsComponent.forEach((component) => {
    addSelectionListeners(component);
  });
}

function setScore() {
  bluePoints = String(sessionStorage.setItem("bluePoints", "0"));
  orangePoints = String(sessionStorage.setItem("orangePoints", "0"));
}

function addSelectionListeners(component: Element) {
  component.addEventListener("mouseover", (event) => {
    const selectedItem = getListItem(event);
    if (!selectedItem) return;
    updateThemeImage(selectedItem);
    if (selectedItem.classList.contains("is-selected")) return;
    setSelected(selectedItem, true);
  });
  component.addEventListener("mouseout", (event) => {
    const selectedItem = getListItem(event);
    if (!selectedItem) return;
    restoreThemeImage(component);
    if (selectedItem.classList.contains("is-selected")) return;
    setSelected(selectedItem, false);
  });
  component.addEventListener("click", (event) => {
    const selectedItem = getListItem(event);
    if (!selectedItem) return;
    changeSelectionWrapper(selectedItem);
    resetSelection(component);
    selectedItem.classList.add("is-selected");
    setSelected(selectedItem, true);
    updateThemeImage(selectedItem);
    updateStartBtn();
  });
}

function getListItem(event: Event) {
  if (!(event.target instanceof Element)) return null;
  return event.target.closest(".settings-component__li-item");
}

function setSelected(selectedItem: Element, isSelected: boolean) {
  const img = selectedItem.querySelector("img");
  const yellowSelector = selectedItem.querySelector(".yellow-selector");
  if (!img || !yellowSelector) return;
  if (isSelected) {
    img.src = BULLET_SELECTED;
    yellowSelector.classList.remove("hidden");
    yellowSelector.classList.add("visible");
  } else {
    img.src = BULLET;
    yellowSelector.classList.remove("visible");
    yellowSelector.classList.add("hidden");
  }
}

function resetSelection(gameThemeList: Element) {
  const selectedItems = gameThemeList.querySelectorAll(".is-selected");
  selectedItems.forEach((selectedItem) => {
    selectedItem.classList.remove("is-selected");
    setSelected(selectedItem, false);
  });
}

function setRightImg(path: string) {
  const rightColumnImage = document.getElementById(
    "right-column__img",
  ) as HTMLImageElement;
  if (!rightColumnImage) return;
  rightColumnImage.src = path;
}

function updateThemeImage(selectedItem: Element) {
  if (selectedItem.classList.contains("code-vibes")) {
    setRightImg(CODE_VIBES_IMG);
  }
  if (selectedItem.classList.contains("food-vibes")) {
    setRightImg(FOOD_THEME_IMG);
  }
}

function restoreThemeImage(component: Element) {
  const clickedItem = component.querySelector(".is-selected");
  if (!clickedItem) return;
  updateThemeImage(clickedItem);
}

function changeSelectionWrapper(selectedItem: Element) {
  const section = selectedItem.closest(".settings-component") as HTMLElement;
  if (!section) return;
  const content = selectedItem.querySelector("span")?.textContent;
  if (!content || !section) return;
  const key = section.dataset.key;
  document.querySelector(`[data-target="${key}"]`)!.textContent = content;
  if (key === "board-size") {
    sessionStorage.setItem("pairCount", String(parseInt(content) / 2));
  }
  if(key === "avatar") {
     sessionStorage.setItem("myPlayer", content.toLowerCase());
     sessionStorage.setItem("currentPlayer", content.toLowerCase());
  }
  if(key === "game-theme") {
     sessionStorage.setItem("theme", content);
  }
}

function allSectionsSelected(): boolean {
  const sections = document.querySelectorAll(".settings-component");
  const sectionsArray = Array.from(sections);
  return sectionsArray.every(
    (section) => section.querySelector(".is-selected") !== null,
  );
}

function updateStartBtn() {
  const startBtn = document.querySelector(
    ".button--small",
  ) as HTMLButtonElement;
  redirectToGame(startBtn);
  if (!startBtn) return;
  startBtn.disabled = !allSectionsSelected();
}

function redirectToGame(startBtn:HTMLButtonElement) {
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      location.href = "./game.html";
    });
  }
}
