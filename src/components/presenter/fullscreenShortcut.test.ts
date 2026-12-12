import { describe, expect, it } from "vitest";
import { deckShortcutIndex, isFullscreenShortcut } from "./fullscreenShortcut";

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

describe("deckShortcutIndex", () => {
  it("maps ⌘1…⌘9 and Ctrl+1…9 to talk indexes", () => {
    expect(deckShortcutIndex(key("1", { metaKey: true }))).toBe(0);
    expect(deckShortcutIndex(key("5", { ctrlKey: true }))).toBe(4);
    expect(deckShortcutIndex(key("9", { metaKey: true }))).toBe(8);
  });

  it("ignores plain digits, 0 and other combinations", () => {
    expect(deckShortcutIndex(key("1"))).toBeUndefined();
    expect(deckShortcutIndex(key("0", { metaKey: true }))).toBeUndefined();
    expect(deckShortcutIndex(key("1", { metaKey: true, shiftKey: true }))).toBeUndefined();
    expect(deckShortcutIndex(key("f", { metaKey: true }))).toBeUndefined();
  });
});
