import { BOTS, type BotId } from "./bots";

/**
 * Each speaker picks one of Devin's bots for the whole event: library card,
 * talk cover, footer and agenda. The bot's color tints the speaker's slides.
 * Add yourself here in the same pull request as your deck and pick a bot
 * nobody uses yet (the list is in src/brand/bots.ts).
 */
export type Speaker = {
  id: string;
  name: string;
  /** Optional: leave it out until the speaker confirms how they want to be introduced. */
  role?: string;
  /** Portrait under public/speakers/, if the speaker provided one. */
  photo?: string;
  bot: BotId;
};

export const speakers = {
  /** The organizing team: opening deck and the speaker guide. */
  organizacion: { id: "organizacion", name: "Equipo organizador", role: "Devin Community", bot: "octagon" },
  /* The five talks of the night. Placeholders: replace name, role and bot with each speaker's. */
  /** «Devin for Solo Founders» (devin.byjosue.dev). */
  josue: { id: "josue-lopez", name: "Josué López", role: "Campus Leader · Ai Labs", bot: "mushroom" },
  /** «Contraté 4 Bots para el turno de noche. Despedí a 3.» */
  daniela: { id: "daniela-huezo", name: "Daniela Huezo", role: "Product Engineer", bot: "dome" },
  /** «Devin by Cognition: cloud agents, modelos SWE y Fusion». */
  walter: { id: "walter-morales", name: "Walter Morales", role: "Co-founder · Ai Labs y MediConecto", bot: "blossom" },
  /** «Devin Security: del hallazgo al pull request». */
  seguridad: { id: "hector-martinez", name: "Hector Martinez", role: "Software Engineer · Seguridad y escalabilidad", photo: "/speakers/hector-martinez.png", bot: "hexagon" },
  speaker4: { id: "speaker-4", name: "Speaker Cuatro", role: "Rol por confirmar", bot: "triangle" },
  speaker5: { id: "speaker-5", name: "Speaker Cinco", role: "Rol por confirmar", bot: "teardrop" },
} satisfies Record<string, Speaker>;

export const firstName = (speaker: Speaker) => speaker.name.split(" ")[0];

/** The speaker's color: the body color of their bot. */
export const speakerColor = (speaker: Speaker) => BOTS[speaker.bot].color;
