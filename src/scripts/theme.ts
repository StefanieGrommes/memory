import { currentTheme } from "./score";

/**
 * Dynamically loads the stylesheet for the selected game theme.
 *
 * @returns A promise that resolves after the theme stylesheet has loaded.
 */
export async function loadTheme(): Promise<void> {
  if (currentTheme === "food") {
    await import("../SCSS/themes/food-theme.scss");
  } else {
    await import("../SCSS/themes/code-vibes-theme.scss");
  }
}
