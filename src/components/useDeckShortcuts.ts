import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { backingDeck } from "../decks/backing/deck";
import { talkDecks } from "../decks/talks";
import { deckShortcutDigit } from "./keyboardShortcuts";

/**
 * The whole page goes fullscreen, the same element /slides uses, so it lasts
 * across deck changes. Another element in fullscreen (the presenter's stage)
 * is about to unmount, so it hands over to the page first.
 */
async function enterFullscreen() {
  const root = document.documentElement;
  if (document.fullscreenElement === root) return;
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    await root.requestFullscreen?.();
  } catch {
    // Without fullscreen permission the deck still opens; ⌘F tries again.
  }
}

/** ⌥1…⌥9 open that talk's first slide (⌥0 the backing) in /slides, in fullscreen, from any page of the site. */
export function useDeckShortcuts() {
  const navigate = useNavigate();
  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      const digit = deckShortcutDigit(event);
      if (digit === undefined) return;
      const deck = digit === 0 ? backingDeck : talkDecks[digit - 1];
      if (!deck) return;
      event.preventDefault();
      void enterFullscreen();
      void navigate({ to: "/slides/$deckSlug", params: { deckSlug: deck.slug }, search: { slide: undefined } });
    }
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [navigate]);
}
