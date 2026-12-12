import { describe, expect, it } from "vitest";
import { deckShortcutIndex, isFullscreenShortcut } from "./keyboardShortcuts";

const key = (k: string, mods: Partial<Record<"metaKey" | "ctrlKey" | "altKey" | "shiftKey", boolean>> = {}) => ({
  key: k,
  metaKey: false,
  ctrlKey: false,
  altKey: false,
  shiftKey: false,
  ...mods,
});

describe("isFullscreenShortcut", () => {
  it("matches ⌘F and Ctrl+F", () => {
    expect(isFullscreenShortcut(key("f", { metaKey: true }))).toBe(true);
    expect(isFullscreenShortcut(key("F", { metaKey: true }))).toBe(true);
    expect(isFullscreenShortcut(key("f", { ctrlKey: true }))).toBe(true);
  });

  it("ignores a plain F and other combinations", () => {
    expect(isFullscreenShortcut(key("f"))).toBe(false);
    expect(isFullscreenShortcut(key("f", { metaKey: true, shiftKey: true }))).toBe(false);
    expect(isFullscreenShortcut(key("f", { metaKey: true, altKey: true }))).toBe(false);
    expect(isFullscreenShortcut(key("g", { metaKey: true }))).toBe(false);
  });
});

const code = (c: string, mods: Partial<Record<"metaKey" | "ctrlKey" | "altKey" | "shiftKey", boolean>> = {}) => ({
  code: c,
  metaKey: false,
  ctrlKey: false,
  altKey: false,
  shiftKey: false,
  ...mods,
});

describe("deckShortcutIndex", () => {
  it("maps ⌥1…⌥9 (row and numpad) to talk indexes", () => {
    expect(deckShortcutIndex(code("Digit1", { altKey: true }))).toBe(0);
    expect(deckShortcutIndex(code("Digit5", { altKey: true }))).toBe(4);
    expect(deckShortcutIndex(code("Numpad3", { altKey: true }))).toBe(2);
  });

  it("ignores plain digits, 0, ⌘ and other combinations", () => {
    expect(deckShortcutIndex(code("Digit1"))).toBeUndefined();
    expect(deckShortcutIndex(code("Digit0", { altKey: true }))).toBeUndefined();
    expect(deckShortcutIndex(code("Digit1", { metaKey: true }))).toBeUndefined();
    expect(deckShortcutIndex(code("Digit1", { altKey: true, shiftKey: true }))).toBeUndefined();
    expect(deckShortcutIndex(code("KeyF", { altKey: true }))).toBeUndefined();
  });
});
