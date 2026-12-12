/**
 * ⌘F (Ctrl+F outside macOS) toggles fullscreen on the views that project
 * slides, in place of the browser's find bar.
 */
export function isFullscreenShortcut(event: Pick<KeyboardEvent, "key" | "metaKey" | "ctrlKey" | "altKey" | "shiftKey">) {
  return (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "f";
}

type Keys = Pick<KeyboardEvent, "code" | "metaKey" | "ctrlKey" | "altKey" | "shiftKey">;

/**
 * ⌥1…⌥9 jump to that talk in agenda order, from anywhere on the site. It
 * reads the physical key (`code`): on a Mac, ⌥ turns the digit into a symbol.
 * Returns the talk's index, or undefined for any other key.
 */
export function deckShortcutIndex(event: Keys) {
  if (!event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return undefined;
  const match = /^(?:Digit|Numpad)([1-9])$/.exec(event.code);
  return match ? Number(match[1]) - 1 : undefined;
}
