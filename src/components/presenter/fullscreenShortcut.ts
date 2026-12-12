/**
 * ⌘F (Ctrl+F outside macOS) toggles fullscreen on the views that project
 * slides, in place of the browser's find bar.
 */
export function isFullscreenShortcut(event: Pick<KeyboardEvent, "key" | "metaKey" | "ctrlKey" | "altKey" | "shiftKey">) {
  return (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "f";
}

/**
 * ⌘1…⌘9 (Ctrl outside macOS) jump to that talk in agenda order. Returns the
 * talk's index, or undefined when the key isn't one of these shortcuts.
 */
export function deckShortcutIndex(event: Pick<KeyboardEvent, "key" | "metaKey" | "ctrlKey" | "altKey" | "shiftKey">) {
  if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return undefined;
  return /^[1-9]$/.test(event.key) ? Number(event.key) - 1 : undefined;
}
