import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { talkDecks } from "../decks/talks";
import { deckShortcutIndex } from "./keyboardShortcuts";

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

/** ⌥1…⌥9 open that talk's first slide in /slides, in fullscreen, from any page of the site. */
export function useDeckShortcuts() {
  const navigate = useNavigate();
  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      const index = deckShortcutIndex(event);
      if (index === undefined) return;
      const talk = talkDecks[index];
      if (!talk) return;
      event.preventDefault();
      void enterFullscreen();
      void navigate({ to: "/slides/$deckSlug", params: { deckSlug: talk.slug }, search: { slide: undefined } });
    }
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [navigate]);
}
