/*
 * Switching language changes the root segment (/en → /ru), so Next.js reloads the page.
 * To make the switch feel like "only the language changed", we remember the scroll position
 * and whether the mobile menu was open, and restore both after the reload.
 */
const KEY = "nurval:lang-switch";

type Saved = { y: number; menu: boolean; path: string };

export function rememberLangSwitch(menu: boolean) {
  try {
    const saved: Saved = {
      y: window.scrollY,
      menu,
      path: window.location.pathname.replace(/^\/[a-z]{2}(?=\/|$)/, ""),
    };
    sessionStorage.setItem(KEY, JSON.stringify(saved));
  } catch {
    // Storage unavailable — the switch still works, just without restoring.
  }
}

/** Returns what was saved before the switch (once), if it is the same page. */
export function takeLangSwitch(): Saved | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    sessionStorage.removeItem(KEY);
    const saved = JSON.parse(raw) as Saved;
    const path = window.location.pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "");
    return saved.path === path ? saved : null;
  } catch {
    return null;
  }
}
