import { describe, expect, it } from "vitest";
import { deckShortcutDigit, isFullscreenShortcut } from "./keyboardShortcuts";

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

describe("deckShortcutDigit", () => {
  it("maps ⌥0…⌥9 (row and numpad) to their digit", () => {
    expect(deckShortcutDigit(code("Digit1", { altKey: true }))).toBe(1);
    expect(deckShortcutDigit(code("Digit5", { altKey: true }))).toBe(5);
    expect(deckShortcutDigit(code("Numpad3", { altKey: true }))).toBe(3);
    expect(deckShortcutDigit(code("Digit0", { altKey: true }))).toBe(0);
    expect(deckShortcutDigit(code("Numpad0", { altKey: true }))).toBe(0);
  });

  it("ignores plain digits, ⌘ and other combinations", () => {
    expect(deckShortcutDigit(code("Digit1"))).toBeUndefined();
    expect(deckShortcutDigit(code("Digit0"))).toBeUndefined();
    expect(deckShortcutDigit(code("Digit1", { metaKey: true }))).toBeUndefined();
    expect(deckShortcutDigit(code("Digit1", { altKey: true, shiftKey: true }))).toBeUndefined();
    expect(deckShortcutDigit(code("KeyF", { altKey: true }))).toBeUndefined();
  });
});
