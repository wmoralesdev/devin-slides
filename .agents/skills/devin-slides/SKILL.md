---
name: devin-slides
description: Crea, completa y revisa charlas en este repo de Devin Slides (React + kit visual de Devin), con guía móvil, encuestas y tiempos. Usala cuando un speaker quiere subir su charla, convertir un PDF o imágenes exportadas en un deck, reemplazar un borrador por una slide real o cambiar algo visual de un deck.
---

# Devin Slides

Trabajás sobre la app de slides de la comunidad Devin. Cada charla es una carpeta en `src/decks/<slug>/` y entra al repositorio con un pull request. El resultado es un deck navegable en la app, no un PPTX ni otro servicio. Si te piden solo planificación o una crítica, respondé en ese alcance. Si te piden crear o modificar slides, implementá y verificá.

Todas las charlas comparten la misma línea gráfica, tomada de devin.ai. Tu trabajo es que una slide nueva parezca hecha por la misma persona que hizo las demás.

## Ubicar el trabajo

- Leé `AGENTS.md`, `CONTRIBUTING.md`, el `deck.ts` de la charla y los componentes que importa.
- La charla de ejemplo `src/decks/tu-charla/` usa todas las piezas del kit: copiala como punto de partida.
- Las charlas se ordenan en `src/decks/talks.ts`. La apertura del evento está en `src/decks/apertura/`.
- Kit compartido en `src/decks/kit/`: `layouts.tsx` (bloques y slides completas), `talk.tsx` (`defineTalk`, `imageSlides`), `kit.css` (bots animados, entradas y portadas).
- Identidad en `src/brand/`: `bots.ts` + `DevinBot.tsx` (bots oficiales de Devin), `hexes.ts` (paleta), `Hex.tsx` (símbolo de Devin), `speakers.ts`, `event.ts`, `Brand.tsx` (logos oficiales).
- [references/design-system.md](references/design-system.md) tiene tokens, tamaños, la API del kit y las reglas de bots y logos. Leelo antes de crear una slide.
- Una solicitud de contenido no implica rediseñar la app, tocar Convex, publicar ni iniciar sesiones en vivo.

## Cómo está armada una charla

`defineTalk()` genera siempre la misma estructura:

| # | Slide | Componente |
| --- | --- | --- |
| 00 | Portada de espera compartida (`espera`) | `HoldingCoverSlide` |
| 01 | Portada de la charla (`portada`) + encuesta de apertura opcional | `TalkCover` |
| 02 | Speaker (`<speaker.id>`) | `SpeakerIntro` |
| 03… | Una por cada entrada de `outline` | `DraftSlide` hasta que pases `component` |
| último | `preguntas` | `ClosingSlide` |

Una entrada del `outline` sin `component` se muestra como borrador. La biblioteca cuenta esos borradores («2 de 9 slides por armar»).

## Subir una charla nueva

1. Agregá al speaker en `src/brand/speakers.ts` con un bot de Devin propio (`bot`, de `src/brand/bots.ts`) que nadie use (el test lo verifica). Los lugares reservados `speaker4` y `speaker5` ya tienen carpeta en `src/decks/speaker-N/`. `src/decks/turno-de-noche/` es un ejemplo de charla completa con componentes propios sobre la línea de `devin-for-solo-founders` (escenario 1920×1080 en `Stage.tsx`), con los bots de Devin como interfaz. Si hay retrato, va en `public/speakers/<id>.png`.
2. Creá `src/decks/<slug>/deck.ts` con `defineTalk({ slug, title, description, topic, speaker, accent, about, outline })`. El slug: minúsculas, números y guiones.
3. Importá el deck en `src/decks/talks.ts`, en su turno de la agenda.
4. Escribí el `outline`: una idea por slide, con `slug`, `title`, `kicker` (momento · tiempo) y `guide.intro`.
5. Construí cada slide (sección siguiente) o subí imágenes exportadas.

### Slides en React (preferido)

```tsx
import { Eyebrow, SlideFrame, Steps } from "../kit/layouts";

export function ElFlujoSlide() {
  return (
    <SlideFrame>
      <Eyebrow>Flujo · 1:30</Eyebrow>
      <h2 className="dv-heading">De la tarea al pull request</h2>
      <Steps items={[
        { title: "Tarea", body: "El pedido con el criterio de aceptación." },
        { title: "Devin", body: "Planifica, programa y corre las pruebas." },
        { title: "Review", body: "Una persona aprueba el pull request." },
      ]} />
    </SlideFrame>
  );
}
```

Pasalo en el outline: `{ slug: "el-flujo", …, component: ElFlujoSlide }`. `defineTalk` le inyecta el número y el footer con el bot del speaker y su color; no los escribas a mano. Para mostrar una sesión de agente usá `Terminal` con líneas `user`, `devin`, `tool`, `done` y `note`.

### Slides exportadas como imágenes

Si el speaker ya tiene la presentación armada, exportala a imágenes 16:9. Desde un PDF:

```bash
mkdir -p public/talks/<slug>
pdftoppm -png -r 150 charla.pdf public/talks/<slug>/slide
```

```ts
outline: [
  ...imageSlides("<slug>", [
    { file: "slide-01.png", title: "El problema", kicker: "Contexto · 2:00", guide: { intro: "…" } },
  ]),
],
```

Cada imagen es una slide 16:9 (`fit: "cover"` para recortar). Escribí igual `guide.intro` por slide: es lo que lee el público en el teléfono, y el `alt` de la imagen sale de ahí o de `alt`.

## Contenido y ritmo

- Definí qué tiene que entender la audiencia al terminar y organizá las slides alrededor de eso. Una idea por slide.
- Español natural con voseo, frases que el speaker pueda decir en voz alta. Evitá slogans.
- Explicá siglas antes de usarlas.
- Una encuesta en la portada suele alcanzar; agregá otra solo si la participación cambia algo.
- Sincronizá el texto proyectado, `title`, `kicker`, `guide.intro`, `guide.sections` y `guide.takeaway`.
- `speakerNotes` es solo para el presentador (`script`, `timing`, `cues`). No pongas información confidencial: es código del frontend.
- Kickers con tiempo que sumen la duración (15 min: 0:30 + 0:30 + outline + preguntas).

## Fuentes y hechos

Antes de afirmar funciones, precios, planes o benchmarks de Devin, verificalo en docs.devin.ai o en una fuente primaria de Cognition y anotá la fuente en el guion. Si no lo podés verificar, dejalo fuera. No inventes métricas, resultados de demos ni capturas; una sesión recreada se marca como ejemplo.

## Visuales

Leé [references/design-system.md](references/design-system.md). Lo esencial:

- **Lienzo casi blanco** (`#fcfcfc`), tinta `#191919`, Inter con tracking negativo para títulos (peso 560), Geist Mono para etiquetas, azul Devin `#317cff` como único acento fuerte. El tema oscuro sale de los mismos tokens `--slide-*`.
- **Bots oficiales de Devin, con vida.** Cada speaker tiene su bot fijo; no lo reutilices para otra persona. Para decorar usá `Bot`, `BotOrbit` y los `bot` de `Columns`/`Timeline`/`Cards`, con `mood` (`awake`, `asleep`, `boot`) y `motion` (`float`, `sway`, `hop`). No recolorees las imágenes ni dibujes bots propios. Colores: la paleta de devin.ai (`blue`, `sky`, `green`, `coral`, `lavender`, `orange`, `ink`, `mist`) y `--talk`, el color del bot del speaker.
- **La nutria, con moderación.** `OtterArt` dibuja la nutria oficial de Devin. Ya aparece en la portada de espera y en el cierre de la apertura; en una charla, como mucho una vez. Nada de fotos ni collages, y una figura protagonista por slide.
- **Animado.** Usá las clases de entrada (`dv-in`, `dv-in-zoom`, `dv-in-pop`, `dv-in-left`, `dv-in-up`, `dv-type`) escalonadas con `d(n)`, y `ambientMotion: true` en la slide para el movimiento continuo.
- **Logos:** solo los oficiales de `Brand.tsx` (`DevinLogo`, `DevinWordmark`) o `DevinSymbol`. No los redibujes, recolorees ni deformes. No agregues logos, nombres de productos ni colores de otras marcas: en las slides no va nada que no sea Devin.
- Bordes finos, radios chicos (`--dv-radius`), sombras suaves. Tamaños en `cqw`, nunca en `px`.
- Prefijo CSS propio por charla (por ejemplo `cr-` para «Code review») en un `.css` dentro de su carpeta.

## Implementación

| Pieza | Dónde |
| --- | --- |
| Charla (orden, títulos, guías, preguntas) | `src/decks/<slug>/deck.ts` |
| Orden de la agenda | `src/decks/talks.ts` |
| Slides reales de una charla | `src/decks/<slug>/*.tsx` + `<slug>.css` |
| Imágenes exportadas | `public/talks/<slug>/` |
| Kit compartido | `src/decks/kit/` |
| Tokens del lienzo | `src/decks/slides.css` |
| Speakers, bots, evento, logos | `src/brand/` |

- `component` recibe la referencia del componente, no `<Componente />`. `guide` y `question` son datos serializables.
- Las slides se renderizan a la vez en el escenario y en las miniaturas: IDs SVG únicos (`useId`), nada interactivo dentro de la slide.
- El movimiento solo corre con `ambientMotion: true` y el escenario en `data-motion-state="running"`; respetá `prefers-reduced-motion`.
- No agregues dependencias para resolver una composición que el kit ya permite. Si un patrón se repite en dos charlas, proponé sumarlo al kit.

## Verificación y entrega

- `npm run typecheck`, `npm test` y `npm run build`. `git diff --check` debe pasar.
- Abrí `/slides/<slug>?slide=<slide>` y revisá tema claro y oscuro, miniaturas del presentador (`/deck/<slug>`), una slide con encuesta abierta y la guía del teléfono (390 px).
- Decí qué no pudiste verificar. Un build verde no prueba que el diseño esté bien.

Entregá un pull request con la ruta de la vista previa y una explicación breve de lo que cambió.
