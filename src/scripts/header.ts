import { currentTheme } from "./score";
import { displayFoodHeader } from "./templates";

/**
 * Generates the food theme header and replaces the existing header content.
 */
export function generateHeader(): void {
  if (currentTheme === "code-vibes") return;
  const header = document.querySelector("header");
  if (!header) return;
  header.innerHTML = displayFoodHeader();
}
