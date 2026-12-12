import { speakers } from "../../brand/speakers";
import { defineTalk } from "../kit/talk";
import { AsiArrancaSlide, CierreSlide, DemoVideoSlide, JuegoYPruebasSlide, TrabajandoSlide } from "./Slides";

/**
 * «Flappy Cat nativo con Devin», de Saúl Calderón.
 * Deck corto y visual: 7 slides (portada → speaker → 4 outline → cierre).
 */
export const flappyCatConDevinDeck = defineTalk({
  slug: "flappy-cat-con-devin",
  title: "Flappy Cat nativo con Devin",
  description:
    "Cómo pedirle a Devin un juego iOS completo: SwiftUI + SpriteKit, Simulador, capturas y un repo en GitHub… en ~9m25s de sesión.",
  topic: "iOS con Devin",
  speaker: speakers.saul,
  cover: "portal",
  highlight: "con Devin",
  subtitle: "Del prompt al Simulador: un Flappy Cat nativo, sin dependencias de terceros.",
  duration: "10 min",
  about:
    "Product Engineer en El Salvador. Construyo con agentes de IA y organizo eventos de comunidad de developers en San Salvador.",
  closingComponent: CierreSlide,
  openingQuestion: {
    id: "flappy-cat-experiencia-ios",
    prompt: "¿Alguna vez pediste a Devin (u otro agente) que arme una app nativa?",
    type: "single",
    options: [
      { id: "si-ios", label: "Sí, una app iOS/macOS" },
      { id: "si-otra", label: "Sí, pero en otra plataforma" },
      { id: "no-todavia", label: "Todavía no" },
      { id: "hoy", label: "Hoy es el día" },
    ],
  },
  outline: [
    {
      slug: "asi-arranca",
      title: "Así arranca: macOS + el prompt",
      kicker: "Así arranca · 1:45",
      component: AsiArrancaSlide,
      guide: {
        intro: "Sesión macOS con el prompt pegado: chat, logo de Apple y el panel Computer / iOS Simulator / Progress / Files.",
        sections: [
          { title: "1 Chat con Devin", body: "El prompt del Flappy Cat nativo." },
          { title: "2 Sesión macOS", body: "El logo de Apple marca la plataforma." },
          { title: "3 Simulador y computadora", body: "Computer, iOS Simulator, Progress y Files." },
        ],
      },
      speakerNotes: {
        script: "Señalá los tres callouts. El prompt ya se lee en la captura.",
        timing: "1:45",
      },
    },
    {
      slug: "trabajando",
      title: "Devin trabajando",
      kicker: "Devin trabajando · 2:15",
      component: TrabajandoSlide,
      guide: {
        intro: "Secuencia: entorno + Simulador → tool calls → juego corriendo. ~9m25s, +1822 líneas, 0 deps.",
      },
      speakerNotes: { script: "Recorré las tres capturas. Repetí ~9m25s.", timing: "2:15" },
    },
    {
      slug: "juego-y-pruebas",
      title: "El juego y las pruebas",
      kicker: "El juego y las pruebas · 2:15",
      component: JuegoYPruebasSlide,
      guide: {
        intro: "Mid-flight, Game Over (Best 5) y el panel de tests: 6 passed, 0 failed.",
      },
      speakerNotes: { script: "Dejá que se vean el gato, el Game Over y el 6 passed.", timing: "2:15" },
    },
    {
      slug: "demo",
      title: "Demo en video",
      kicker: "Demo · 2:15",
      component: DemoVideoSlide,
      guide: {
        intro: "Dos clips en loop: el proceso en Devin y el gameplay con los tests.",
      },
      speakerNotes: { script: "Dejá correr los videos unos segundos.", timing: "2:15" },
    },
  ],
});
