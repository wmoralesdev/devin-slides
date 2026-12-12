import type { Deck } from "../types";
import { BackingSlide } from "./BackingSlide";

/** One slide to leave on the projector between moments: Devin's otter and nothing else. */
export const backingDeck: Deck = {
  slug: "backing",
  title: "Backing",
  description: "Una sola slide con la nutria de Devin y el logo de Ai Labs, para dejar proyectada de fondo.",
  category: "Backing",
  duration: "—",
  accent: "#317cff",
  firstSlideNumber: 0,
  presentationMode: "standalone",
  backdrop: true,
  slides: [
    {
      slug: "nutria",
      title: "Devin",
      kicker: "Backing",
      component: BackingSlide,
      ambientMotion: true,
      guide: { intro: "Devin nos acompaña mientras tanto." },
      speakerNotes: { script: "Fondo para proyectar entre momentos del evento.", timing: "—" },
    },
  ],
};
