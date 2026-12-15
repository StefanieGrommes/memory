import { currentTheme } from "./score";

export async function loadTheme() {
  if (currentTheme === "food") {
    await import("../SCSS/themes/food-theme.scss");
  } else {
    await import("../SCSS/themes/code-vibes-theme.scss");
  }
}
