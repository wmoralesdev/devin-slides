/**
 * ⌘F (Ctrl+F outside macOS) toggles fullscreen on the views that project
 * slides, in place of the browser's find bar.
 */
export function isFullscreenShortcut(event: Pick<KeyboardEvent, "key" | "metaKey" | "ctrlKey" | "altKey" | "shiftKey">) {
  return (event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "f";
}
