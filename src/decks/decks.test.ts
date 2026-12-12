import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { decks } from ".";
import { talkDecks } from "./talks";
import { BOT_IDS, botSrc } from "../brand/bots";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const publicDir = fileURLToPath(new URL("../../public/", import.meta.url));

/** These checks run in CI on every pull request that adds or edits a talk. */
describe("Devin decks", () => {
  it("opens with the event deck followed by the talks", () => {
    expect(decks[0].slug).toBe("apertura");
    expect(talkDecks.length).toBeGreaterThan(0);
  });

  it("keeps deck slugs, slide slugs and question ids unique and well formed", () => {
    expect(new Set(decks.map((deck) => deck.slug)).size).toBe(decks.length);
    const questionIds = decks.flatMap((deck) =>
      deck.slides.flatMap((slide) => (slide.question ? [slide.question.id] : [])),
    );
    expect(new Set(questionIds).size).toBe(questionIds.length);
    for (const deck of decks) {
      expect(deck.slug, deck.slug).toMatch(SLUG);
      expect(deck.slug.length, deck.slug).toBeLessThanOrEqual(100);
      expect(deck.slides.length, deck.slug).toBeLessThanOrEqual(100);
      const slugs = deck.slides.map((slide) => slide.slug);
      expect(new Set(slugs).size, deck.slug).toBe(slugs.length);
      for (const slug of slugs) expect(slug, `${deck.slug}/${slug}`).toMatch(SLUG);
    }
  });

  it("starts every deck with the shared 00 cover and ends talks with questions", () => {
    // The backing deck is a single projection slide (the otter), with no cover.
    for (const deck of decks.filter((deck) => deck.slug !== "backing")) {
      expect(deck.firstSlideNumber).toBe(0);
      expect(deck.slides[0].slug).toBe("espera");
      expect(deck.slides[0].question).toBeUndefined();
    }
    for (const deck of talkDecks) {
      expect(deck.slides.at(-1)?.slug).toBe("preguntas");
    }
  });

  it("gives every speaker their own Devin bot", () => {
    const owners = new Map<string, string>();
    for (const deck of talkDecks) {
      const speaker = deck.speaker!;
      expect(speaker, deck.slug).toBeDefined();
      // Devin only: one of the official bots shipped in public/brand/bots/.
      expect(BOT_IDS as readonly string[], speaker.id).toContain(speaker.bot);
      const owner = owners.get(speaker.bot);
      expect(owner === undefined || owner === speaker.id, `${speaker.id} usa el mismo bot que ${owner}`).toBe(true);
      owners.set(speaker.bot, speaker.id);
    }
  });

  it("ships both images of every Devin bot", () => {
    for (const id of BOT_IDS) {
      for (const eyes of ["on", "off"] as const) {
        const src = botSrc(id, eyes);
        expect(existsSync(publicDir + src.slice(1)), src).toBe(true);
      }
    }
  });

  it("only references images and portraits that exist under public/", () => {
    for (const deck of talkDecks) {
      if (deck.speaker?.photo) {
        expect(existsSync(publicDir + deck.speaker.photo.replace(/^\//, "")), deck.speaker.photo).toBe(true);
      }
      for (const slide of deck.slides) {
        const name = (slide.component as { displayName?: string }).displayName ?? "";
        const src = name.match(/ImageSlide\((\/[^)]+)\)/)?.[1];
        if (src) expect(existsSync(publicDir + src.slice(1)), `${deck.slug}: ${src}`).toBe(true);
      }
    }
  });

  it("keeps Flappy Cat at 7 talk slides (xx / 07)", () => {
    const deck = talkDecks.find((entry) => entry.slug === "flappy-cat-con-devin");
    expect(deck).toBeDefined();
    const talkSlides = deck!.slides.filter((slide) => slide.slug !== "espera");
    expect(talkSlides.map((slide) => slide.slug)).toEqual([
      "portada",
      "saul-calderon",
      "asi-arranca",
      "trabajando",
      "juego-y-pruebas",
      "demo",
      "preguntas",
    ]);
    expect(talkSlides).toHaveLength(7);
  });
});
