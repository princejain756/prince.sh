export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "prince-theme";

export function getInitialTheme(): ThemeMode {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // Ignore storage access failures in private browsing
  }
  return "light";
}

/**
 * Applies light or dark mode synchronously across one reflow and two animation
 * frames so CSS-variable-bound controls never stall mid-transition.
 */
export function applyThemeWithoutFreeze(next: ThemeMode): void {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.setAttribute("data-theme", next);
  root.classList.toggle("dark", next === "dark");
  root.style.colorScheme = next;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", next === "dark" ? "#111725" : "#EEF2FA");
  }

  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage persistence errors
  }

  void root.offsetHeight;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.classList.remove("theme-switching");
    });
  });
}
