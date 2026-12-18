const BULLET = "../assets/ul-bullet-default.svg";
const BULLET_SELECTED = "../assets/ul-bullet-selected.svg";
const CODE_VIBES_IMG = "../assets/code-vibes-theme.svg";
const FOOD_THEME_IMG = "../assets/food-theme.svg";
const startBtn = document.querySelector(".button--small") as HTMLButtonElement;
const MIN_WIDTH_FOR_36_CARDS = 768;
let bluePoints: string = "0";
let orangePoints: string = "0";

window.addEventListener("load", init);
window.addEventListener("resize", updateStartBtn);

/**
 * Initializes settings interactions and resets persisted scores.
 */
function init(): void {
  findSelectedTheme();
  setScore();
  redirectToGame(startBtn);
  updateStartBtn();
}

/**
 * Registers selection listeners for every settings component.
 */
function findSelectedTheme(): void {
  const settingsComponent = document.querySelectorAll(".settings-component");
  settingsComponent.forEach((component): void => {
    addSelectionListeners(component);
  });
}

/**
 * Resets player scores in session storage.
 */
function setScore(): void {
  sessionStorage.setItem("bluePoints", "0");
  sessionStorage.setItem("orangePoints", "0");
}

/**
 * Adds hover and click interactions to a settings component.
 *
 * @param component - Settings component element to configure.
 */
function addSelectionListeners(component: Element): void {
  component.addEventListener("mouseover", (event): void =>
    previewSelection(event),
  );
  component.addEventListener("mouseout", (event): void =>
    restoreSelection(event, component),
  );
  component.addEventListener("click", (event): void =>
    selectSetting(event, component),
  );
}

/**
 * Temporarily previews the settings item under the pointer.
 *
 * @param event - Mouse event.
 */
function previewSelection(event: Event): void {
  const selectedItem = getListItem(event);
  if (!selectedItem) return;
  updateThemeImage(selectedItem);
  if (!selectedItem.classList.contains("is-selected")) {
    setSelected(selectedItem, true);
  }
}

/**
 * Restores the visual state after the pointer leaves a setting.
 *
 * @param event - Mouse event.
 * @param component - Settings component being restored.
 */
function restoreSelection(event: Event, component: Element): void {
  const selectedItem = getListItem(event);
  if (!selectedItem) return;
  restoreThemeImage(component);
  if (!selectedItem.classList.contains("is-selected")) {
    setSelected(selectedItem, false);
  }
}

/**
 * Applies a selected settings item and updates dependent UI state.
 *
 * @param event - Click event.
 * @param component - Settings component containing the item.
 */
function selectSetting(event: Event, component: Element): void {
  const selectedItem = getListItem(event);
  if (!selectedItem) return;
  changeSelectionWrapper(selectedItem);
  resetSelection(component);
  selectedItem.classList.add("is-selected");
  setSelected(selectedItem, true);
  updateThemeImage(selectedItem);
  updateStartBtn();
}

/**
 * Finds the settings list item associated with an event.
 *
 * @param event - Mouse or click event.
 * @returns The matching list item, or `null` if none was found.
 */
function getListItem(event: Event): Element | null {
  if (!(event.target instanceof Element)) return null;
  return event.target.closest(".settings-component__li-item");
}

/**
 * Updates the selected visual state of a settings list item.
 *
 * @param selectedItem - List item to update.
 * @param isSelected - Whether the item should appear selected.
 */
function setSelected(selectedItem: Element, isSelected: boolean): void {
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
function resetSelection(gameThemeList: Element): void {
  const selectedItems = gameThemeList.querySelectorAll(".is-selected");
  selectedItems.forEach((selectedItem): void => {
    selectedItem.classList.remove("is-selected");
    setSelected(selectedItem, false);
  });
}

/**
 * Updates the large settings preview image.
 *
 * @param path - URL of the image to display.
 */
function setRightImg(path: string): void {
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
function updateThemeImage(selectedItem: Element): void {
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
function restoreThemeImage(component: Element): void {
  const clickedItem = component.querySelector(".is-selected");
  if (!clickedItem) return;
  updateThemeImage(clickedItem);
}

/**
 * Persists a clicked setting and updates its summary label.
 *
 * @param selectedItem - Selected settings list item.
 */
function changeSelectionWrapper(selectedItem: Element): void {
  const section = selectedItem.closest(".settings-component") as HTMLElement;
  if (!section) return;
  const content = selectedItem.querySelector("span")?.textContent;
  if (!content || !section) return;
  const key = section.dataset.key;
  document.querySelector(`[data-target="${key}"]`)!.textContent = content;
  persistSelection(key, content);
}

/**
 * Persists the selected setting under the appropriate session key.
 *
 * @param key - Setting section key.
 * @param content - Selected setting label.
 */
function persistSelection(key: string | undefined, content: string): void {
  if (key === "board-size")
    sessionStorage.setItem("pairCount", String(parseInt(content) / 2));
  if (key === "avatar") persistPlayerSelection(content);
  if (key === "game-theme")
    sessionStorage.setItem("theme", content);
}

/**
 * Persists the selected player and makes it the starting player.
 *
 * @param content - Selected player label.
 */
function persistPlayerSelection(content: string): void {
  const player = content.toLowerCase();
  sessionStorage.setItem("myPlayer", player);
  sessionStorage.setItem("currentPlayer", player);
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
    (section): boolean => section.querySelector(".is-selected") !== null,
  );
}

/**
 * Enables or disables the start button based on completed selections.
 */
function updateStartBtn(): void {
  if (!startBtn) return;
  const is36CardsUnsupported =
    window.innerWidth < MIN_WIDTH_FOR_36_CARDS &&
    document
      .querySelector(
        '.settings-component[data-key="board-size"] .is-selected span',
      )
      ?.textContent?.trim() === "36 cards";
  startBtn.disabled = !allSectionsSelected() || is36CardsUnsupported;
}

/**
 * Redirects to the game page when the start button is clicked.
 *
 * @param startBtn - Start button element.
 */
function redirectToGame(startBtn: HTMLButtonElement): void {
  if (startBtn) {
    startBtn.addEventListener("click", (): void => {
      location.href = "./game.html";
    });
  }
}
