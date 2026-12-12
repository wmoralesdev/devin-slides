import { describe, expect, it } from "vitest";
import { isFullscreenShortcut } from "./fullscreenShortcut";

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
