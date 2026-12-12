# Subí tu charla

Cada charla del meetup es una carpeta en este repositorio. Entra con un pull request y, cuando se integra, aparece en la biblioteca, en la agenda de la apertura y en `/slides/<slug>` para compartirla después.

Hay tres formas de armarla. Podés mezclarlas dentro de la misma charla.

| Forma | Ideal si… | Qué subís |
| --- | --- | --- |
| **Kit en React** | querés slides que escalen a cualquier pantalla y cambien solas al tema oscuro | componentes en `src/decks/<slug>/` |
| **Imágenes exportadas** | ya tenés la presentación armada en otra herramienta o en PDF | PNG/JPG/WebP/SVG en `public/talks/<slug>/` |
| **Pedíselo a Devin** | preferís revisar a escribir | un prompt; Devin abre el PR |

## 0. Preparar el entorno

Necesitás Node.js 22.12 o posterior.

```bash
git clone https://github.com/<tu-usuario>/devin-slides.git   # tu fork
cd devin-slides
npm install
npm run dev
```

Abrí `http://localhost:5173`. No hace falta Convex para ver ni presentar tu deck.

## 1. Sumate como speaker

La agenda tiene cinco charlas. Josué (`devin-for-solo-founders`), Daniela (`turno-de-noche`), Walter (`cloud-agents-swe-fusion`) y Hector (`devin-security`) ya subieron la suya; queda un lugar reservado (`speaker5` en `src/brand/speakers.ts`, con su carpeta `src/decks/speaker-5/`). Completalo con tu nombre y rol, o agregá una entrada nueva. Cada speaker elige uno de los bots oficiales de Devin que no use nadie más: su color tiñe tu portada, tus acentos y tu footer.

```ts
ana: {
  id: "ana-perez",
  name: "Ana Pérez",
  role: "Staff Engineer, Acme",
  photo: "/speakers/ana-perez.png", // opcional
  bot: "gear",
},
```

Bots disponibles (en `src/brand/bots.ts`): `octagon`, `top-tab`, `hexagon`, `triangle`, `teardrop`, `chamfered-drop`, `three-pad`, `four-lobe`, `oval`, `dome`, `notched-plate`, `mushroom`, `gear`, `cloud`, `squircle`, `parallelogram`, `cross`, `wide-hexagon`, `split-disc`, `dog-bone`, `rhombus`, `disc-knob`, `trapezoid`, `blossom`. Son las imágenes oficiales de devin.ai: no las recolorees ni dibujes bots propios.

## 2. Creá tu carpeta

Si tenés un lugar reservado, tu carpeta ya existe (`src/decks/speaker-N/`): reemplazá el título y las slides de ejemplo. Si no, copiá la charla de ejemplo:

```bash
cp -R src/decks/tu-charla src/decks/<slug>
```

El slug usa minúsculas, números y guiones (`code-review-con-agentes`). En `src/decks/<slug>/deck.ts`:

```ts
import { speakers } from "../../brand/speakers";
import { defineTalk } from "../kit/talk";

export const codeReviewDeck = defineTalk({
  slug: "code-review-con-agentes",
  title: "Code review con agentes",
  description: "Una frase que explique de qué se trata.",
  topic: "Code review",
  speaker: speakers.ana,
  cover: "orbit", // portal, stack, peek, orbit o wall: elegí una que no use la charla anterior
  highlight: "con agentes", // parte del título con el degradé de Devin
  about: "Una o dos frases sobre vos.",
  outline: [
    { slug: "el-problema", title: "El problema", kicker: "Contexto · 2:00", guide: { intro: "…" } },
    // …
  ],
});
```

`defineTalk` agrega solo la portada de espera (00), tu portada (01), tu presentación (02) y el cierre de preguntas. Vos escribís el `outline`. Una entrada sin `component` se ve como borrador («Contenido pendiente»), así podés subir primero la estructura y después el contenido.

## 3. Sumala a la agenda

En `src/decks/talks.ts`, importá tu deck y ponelo en tu turno:

```ts
import { codeReviewDeck } from "./code-review-con-agentes/deck";

export const talkDecks = [devinForSoloFoundersDeck, turnoDeNocheDeck, cloudAgentsDeck, codeReviewDeck /* … */];
```

## 4. Armá tus slides

### Opción A · Kit en React

```tsx
// src/decks/<slug>/Slides.tsx
import { Cards, Eyebrow, SlideFrame } from "../kit/layouts";

export function ElProblemaSlide() {
  return (
    <SlideFrame>
      <Eyebrow>Contexto · 2:00</Eyebrow>
      <h2 className="dv-heading">Los PRs esperan más de lo que tardan en escribirse.</h2>
      <Cards
        items={[
          { title: "2 días", body: "Hasta el primer comentario." },
          { title: "40 %", body: "Comentarios de estilo." },
          { title: "1 persona", body: "Revisa todo.", color: "blue", bot: "gear" },
        ]}
      />
    </SlideFrame>
  );
}
```

Y en el outline: `{ slug: "el-problema", …, component: ElProblemaSlide }`.

Bloques disponibles: `SlideFrame`, `Eyebrow`, `Pill`, `Cards`, `Steps`, `Columns`, `Timeline`, `Terminal` (una sesión de Devin), `Checks`, `Bars`, y `Bot`/`BotOrbit` para sumar bots de Devin animados. Usá tamaños en `cqw` y los tokens `--slide-*` para que funcionen el tema claro y el oscuro. Si necesitás estilos propios, creá `<slug>.css` con un prefijo propio. La referencia completa está en [la skill](.agents/skills/devin-slides/references/design-system.md).

### Opción B · Imágenes exportadas

Exportá cada slide a 16:9 (1920 × 1080 o 1600 × 900) y guardalas en `public/talks/<slug>/`. Desde un PDF:

```bash
mkdir -p public/talks/<slug>
pdftoppm -png -r 150 charla.pdf public/talks/<slug>/slide   # brew install poppler
```

Desde tu herramienta de presentaciones: *Exportar → Imágenes (PNG)*. Después listalas en el outline:

```ts
import { defineTalk, imageSlides } from "../kit/talk";

outline: [
  ...imageSlides("<slug>", [
    { file: "slide-01.png", title: "El problema", kicker: "Contexto · 2:00", guide: { intro: "…" } },
    { file: "slide-02.png", title: "Lo que probamos", kicker: "Demo · 4:00", guide: { intro: "…" } },
  ]),
],
```

Escribí `guide.intro` para cada imagen: es lo que lee el público en su teléfono y el texto alternativo de la slide. Usá la línea gráfica de Devin en tu herramienta (fondo `#fcfcfc` o `#141414`, tinta `#191919`, acento `#317cff`, Inter) para que no desentone con el resto.

### Opción C · Pedíselo a Devin

Dale a Devin acceso a tu fork y un prompt como este:

> Usá la skill `devin-slides` de este repo. Armá mi charla «Code review con agentes»: 15 minutos, público mixto (devs y producto). Quiero que se lleven cómo configurar reglas de review y qué no delegar. Soy Ana Pérez, Staff Engineer en Acme. Abrí un PR con el deck, mi speaker y la agenda actualizada.

La skill le explica la estructura del repositorio, el kit y cómo verificar. Revisá el PR como revisarías el de cualquier persona del equipo.

## 5. Dos lecturas: pantalla y teléfono

Cada slide tiene datos para el público, además de lo que se proyecta:

- `title` y `kicker` identifican el momento («Demo · 4:00»). Los kickers deberían sumar la duración de tu charla.
- `guide.intro` resume la idea. `guide.sections` y `guide.takeaway` son opcionales.
- `question` prepara una encuesta (`poll`, `single` o `multiple`, de 2 a 20 opciones) que abrís en vivo. `openingQuestion` va en la portada.
- `speakerNotes` (`script`, `timing`, `cues`) solo se ve en el presentador. No pongas nada confidencial: es código público.

## 6. Verificá y abrí el pull request

```bash
npm run typecheck
npm test
npm run build
```

Abrí `http://localhost:5173/slides/<slug>` y revisá cada slide en tema claro y oscuro (botón luna). En `/deck/<slug>` podés ensayar con el presentador y las notas.

Los tests revisan que tus slugs sean válidos y únicos, que tu bot no lo use otra persona y que existan las imágenes y el retrato que referenciás. CI corre lo mismo en tu PR.

Completá la plantilla del PR. Si el repo está conectado a Vercel, el PR trae una vista previa con tu deck publicado.

## Reglas de marca

- Usá solo los logos oficiales de `src/brand/Brand.tsx` (descargados de [devin.ai/brand](https://devin.ai/brand)). No los recolorees ni deformes.
- **Solo Devin**: nada de otras marcas, logos, nombres de productos ni colores fuera de `HEX_PALETTE` (`ink`, `paper`, `blue`, `mist`).
- Un acento azul por slide; el resto, tinta y grises.
- No inventes métricas ni resultados de demos. Si una pantalla es recreada, marcala como ejemplo.
- Subí solo imágenes y retratos que se puedan publicar.
