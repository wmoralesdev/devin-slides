import type { Deck } from "./types";
import { eventDeck } from "./apertura/deck";
import { talkDecks } from "./talks";
import { tuCharlaDeck } from "./tu-charla/deck";
import { backingDeck } from "./backing/deck";

export type { Deck, SlideDefinition } from "./types";

/** The speaker guide: an example talk that shows how to upload yours. Not on the agenda. */
export const guideDeck = tuCharlaDeck;

// The event opening first, then the talks in agenda order (src/decks/talks.ts),
// then the speaker guide. Keep slugs and question IDs stable so a fork can use
// the same live backend. The backing deck (just the otter, for projection) goes last.
export const decks: Deck[] = [eventDeck, ...talkDecks, guideDeck, backingDeck];

export function findDeck(slug: string): Deck | undefined {
  return decks.find((deck) => deck.slug === slug);
}
