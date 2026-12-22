export type Appearance = "system" | "light" | "dark";

const browser = window.matchMedia("(prefers-color-scheme: dark)");
const root = document.documentElement;
const themeColor = document.querySelector('meta[name="theme-color"]');

export function currentAppearance(): Appearance {
  const value = root.dataset.appearance;
  return value === "light" || value === "dark" ? value : "system";
}

function update() {
  const mode = currentAppearance();
  const color = mode === "system" ? (browser.matches ? "dark" : "light") : mode;
  root.dataset.theme = color;
  themeColor?.setAttribute("content", color === "dark" ? "#101011" : "#f8f7f3");
}

export function setAppearance(mode: Appearance) {
  root.dataset.appearance = mode;
  update();
  try {
    if (mode === "system") localStorage.removeItem("wp-theme");
    else localStorage.setItem("wp-theme", mode);
  } catch {
    // A blocked storage API should only affect persistence.
  }
}

export function followBrowserTheme() {
  browser.addEventListener("change", update);
  update();
  return () => browser.removeEventListener("change", update);
}
