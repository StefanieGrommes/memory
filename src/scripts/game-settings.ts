const BULLET = "/assets/ul-bullet-default.svg";
const BULLET_SELECTED = "/assets/ul-bullet-selected.svg";
const CODE_VIBES_IMG = "/assets/code-vibes-theme.svg";
const FOOD_THEME_IMG = "/assets/food-theme.svg";
const startBtn = document.querySelector(".button--small") as HTMLButtonElement;
let bluePoints: string = "0";
let orangePoints: string = "0";

window.addEventListener("load", init);

/**
 * Initializes settings interactions and resets persisted scores.
 */
function init() {
  findSelectedTheme();
  setScore();
  redirectToGame(startBtn);
}

/**
 * Registers selection listeners for every settings component.
 */
function findSelectedTheme() {
  const settingsComponent = document.querySelectorAll(".settings-component");
  settingsComponent.forEach((component) => {
    addSelectionListeners(component);
  });
}

/**
 * Resets player scores in session storage.
 */
function setScore() {
  sessionStorage.setItem("bluePoints", "0");
  sessionStorage.setItem("orangePoints", "0");
}

/**
 * Adds hover and click interactions to a settings component.
 *
 * @param component - Settings component element to configure.
 */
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

/**
 * Finds the settings list item associated with an event.
 *
 * @param event - Mouse or click event.
 * @returns The matching list item, or `null` if none was found.
 */
function getListItem(event: Event) {
  if (!(event.target instanceof Element)) return null;
  return event.target.closest(".settings-component__li-item");
}

/**
 * Updates the selected visual state of a settings list item.
 *
 * @param selectedItem - List item to update.
 * @param isSelected - Whether the item should appear selected.
 */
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

/**
 * Clears and resets previously selected items in a settings component.
 *
 * @param gameThemeList - Settings component whose selection should be reset.
 */
function resetSelection(gameThemeList: Element) {
  const selectedItems = gameThemeList.querySelectorAll(".is-selected");
  selectedItems.forEach((selectedItem) => {
    selectedItem.classList.remove("is-selected");
    setSelected(selectedItem, false);
  });
}

/**
 * Updates the large settings preview image.
 *
 * @param path - URL of the image to display.
 */
function setRightImg(path: string) {
  const rightColumnImage = document.getElementById(
    "right-column__img",
  ) as HTMLImageElement;
  if (!rightColumnImage) return;
  rightColumnImage.src = path;
}

/**
 * Updates the preview image based on a selected theme.
 *
 * @param selectedItem - Selected theme list item.
 */
function updateThemeImage(selectedItem: Element) {
  if (selectedItem.classList.contains("code-vibes")) {
    setRightImg(CODE_VIBES_IMG);
  }
  if (selectedItem.classList.contains("food-vibes")) {
    setRightImg(FOOD_THEME_IMG);
  }
}

/**
 * Restores the preview image for the component's active selection.
 *
 * @param component - Settings component to inspect.
 */
function restoreThemeImage(component: Element) {
  const clickedItem = component.querySelector(".is-selected");
  if (!clickedItem) return;
  updateThemeImage(clickedItem);
}

/**
 * Persists a clicked setting and updates its summary label.
 *
 * @param selectedItem - Selected settings list item.
 */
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
  if (key === "avatar") {
    sessionStorage.setItem("myPlayer", content.toLowerCase());
    sessionStorage.setItem("currentPlayer", content.toLowerCase());
  }
  if (key === "game-theme") {
    sessionStorage.setItem("theme", content);
  }
}

/**
 * Checks whether one item from every settings section is selected.
 *
 * @returns `true` if all settings sections have a selection.
 */
function allSectionsSelected(): boolean {
  const sections = document.querySelectorAll(".settings-component");
  const sectionsArray = Array.from(sections);
  return sectionsArray.every(
    (section) => section.querySelector(".is-selected") !== null,
  );
}

/**
 * Enables or disables the start button based on completed selections.
 */
function updateStartBtn() {
  if (!startBtn) return;
  startBtn.disabled = !allSectionsSelected();
}

/**
 * Redirects to the game page when the start button is clicked.
 *
 * @param startBtn - Start button element.
 */
function redirectToGame(startBtn: HTMLButtonElement) {
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      location.href = "./game.html";
    });
  }
}
