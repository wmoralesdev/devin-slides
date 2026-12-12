import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { talkDecks } from "../decks/talks";
import { deckShortcutIndex } from "./keyboardShortcuts";

/** ⌥1…⌥9 open that talk's first slide in /slides, from any page of the site. */
export function useDeckShortcuts() {
  const navigate = useNavigate();
  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      const index = deckShortcutIndex(event);
      if (index === undefined) return;
      const talk = talkDecks[index];
      if (!talk) return;
      event.preventDefault();
      void navigate({ to: "/slides/$deckSlug", params: { deckSlug: talk.slug }, search: { slide: undefined } });
    }
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [navigate]);
}
