# Devin Slides

Las slides de la comunidad Devin. Cada speaker sube su charla a este repositorio con un pull request, y todas comparten la línea gráfica de [Devin](https://devin.ai/brand): portada, footer, un bot de Devin por speaker, tipografía y colores. Al presentar, el público sigue una guía en su teléfono y responde encuestas en vivo desde un QR.

El frontend usa **React 19, TypeScript, TanStack Router y Vite** (una SPA). **Convex** sincroniza las sesiones en vivo cuando está configurado; la biblioteca, las presentaciones y la vista `/slides/<deck>` funcionan también sin Convex.

> Basado en [grok-bot-slides](https://github.com/wmoralesdev/grok-bot-slides) y [codex-slides](https://github.com/wmoralesdev/codex-slides): la lógica de sesiones, encuestas y Convex es la misma; la identidad visual y el flujo para subir charlas son nuevos.

## Empezar

Requisitos: Node.js 22.12 o posterior y npm.

```bash
npm install
npm run dev
```

Abrí `http://localhost:5173`. Sin `VITE_CONVEX_URL` la app corre en **modo local**: guarda la sesión en el navegador y sincroniza pestañas del mismo origen. No conecta otros teléfonos. Para probar el recorrido del público usá **Abrir vista del público** desde el modal del QR.

## Subí tu charla

La guía completa está en [CONTRIBUTING.md](CONTRIBUTING.md). En corto:

1. Hacé fork y sumate en `src/brand/speakers.ts` eligiendo tu bot de Devin (o completá tu lugar reservado, `speaker4` o `speaker5`).
2. Copiá `src/decks/tu-charla/` a `src/decks/<slug>/` y editá `deck.ts`.
3. Importá tu deck en `src/decks/talks.ts`.
4. Armá las slides con el kit en React, **o** exportá tu presentación a imágenes en `public/talks/<slug>/` y listalas con `imageSlides()`, **o** pedíselo a Devin con la skill [`devin-slides`](.agents/skills/devin-slides/SKILL.md).
5. Abrí el pull request. CI corre typecheck, tests y build.

## Qué incluye

| Deck | Slug | Qué es |
| --- | --- | --- |
| Apertura | `apertura` | Bienvenida, qué es Devin, agenda (se arma sola desde `talks.ts`), cómo participar y cómo proponer charlas. |
| Subí tu charla a Devin Slides | `tu-charla` | Charla de ejemplo: explica cómo subir una charla y usa todas las piezas del kit (tarjetas, pasos, terminal, una slide de imagen y un borrador). |

Todos los decks empiezan con la misma portada de espera **00** (fuera del tiempo de charla) y terminan con preguntas.

## Rutas

| Ruta | Para qué |
| --- | --- |
| `/` | Biblioteca: apertura, agenda y «Subí tu charla». |
| `/deck/<slug>` | Presentador: slide actual, miniaturas, notas y **Iniciar presentación**. |
| `/present/<slug>/<sesión>` | Presentador en vivo, con encuestas y QR. |
| `/screen/<slug>/<sesión>` | Proyección para la pantalla grande. |
| `/join/<sesión>` | Guía del público en el teléfono (el QR apunta acá). |
| `/slides/<slug>` | Las slides completas, sin sesión, para compartir después. |

## Presentar

1. Abrí un deck y pulsá **Iniciar presentación**.
2. Pulsá **Abrir proyección**, llevá la ventana a la pantalla y activá pantalla completa.
3. Usá **Mostrar QR en proyección** para que el público entre desde su teléfono, sin registro.
4. Abrí la encuesta de la slide. Los resultados se actualizan en el presentador, la proyección y los teléfonos.
5. Avanzá con miniaturas, botones o teclado (Espacio, flechas, Home/End). El público sigue al presentador y puede leer a su ritmo con **Volver al vivo**.
6. Pulsá **Finalizar** para cerrar la sesión.

Las slides se proyectan en tema claro; el botón luna cambia al tema oscuro.

## Personalizar el evento

Los datos del meetup están en [`src/brand/event.ts`](src/brand/event.ts): nombre, edición, ciudad, sede, fecha, hashtag, organizador y la URL del repositorio (`repo`, que habilita el enlace a CONTRIBUTING desde la app). Los campos opcionales vacíos no se muestran. Reemplazá también al speaker `organizacion` de `src/brand/speakers.ts` por personas reales.

## Línea gráfica

Tomada de devin.ai y de su [brand kit](https://devin.ai/brand):

- **Colores**: lienzo `#fcfcfc` / `#141414`, tinta `#191919`, bordes finos `#e6e6e6`, azul `#317cff` y azul suave `#d6e4ff`, más los colores del sitio de Devin: cielo `#5dcfee`, verde `#10b552`, coral `#ff5833`, lavanda `#a59dff`, naranja `#f58e3a` y el degradé verde → naranja → violeta.
- **Tipografía**: Inter para todo el texto y Geist Mono para etiquetas, código y números, como en el producto de Devin. Los títulos del sitio usan Skandia, una fuente comercial que no se incluye.
- **Logos**: los SVG oficiales en `public/brand/` (ver su [README](public/brand/README.md)), con versión clara y oscura.
- **Solo Devin**: ni en el sitio ni en las slides van otras marcas, logos, nombres de productos o colores fuera de esta paleta.
- **La nutria de Devin**: la ilustración oficial del footer de devin.ai (`src/brand/otter.svg`), animada: la torre de bots en su cabeza se balancea y las pantallas parpadean. Aparece en pocos lugares (portada de espera, cierre de la apertura y footer del sitio) para no saturar.
- **Bots de Devin**: los 24 bots oficiales de devin.ai (`public/brand/bots/`) son el avatar de cada speaker y de cada participante. Parpadean, se duermen, se encienden y saltan en las slides; el color del bot de cada speaker es el acento de su charla.
- **Animaciones**: cada slide entra con animaciones escalonadas y movimiento ambiental; todo se apaga con `prefers-reduced-motion`.

La referencia para diseñar slides está en [la skill](.agents/skills/devin-slides/references/design-system.md).

## Conectar Convex

Creá `.env.local` a partir de `.env.example` y ejecutá:

```bash
npm run convex:dev
```

Seguí la CLI para crear o elegir el proyecto. En `.env.local`:

```dotenv
VITE_CONVEX_URL=https://tu-deployment.convex.cloud
VITE_WORKSPACE_SLUG=devin-slides
VITE_PUBLIC_URL=
```

| Variable | Uso |
| --- | --- |
| `VITE_CONVEX_URL` | URL del deployment. Vacía activa el modo local. |
| `VITE_WORKSPACE_SLUG` | Identificador de esta variante (por defecto `devin-slides`). Permite que varias copias compartan un deployment. |
| `VITE_PUBLIC_URL` | Origen público para el QR, por ejemplo `https://slides.tu-dominio.com`. |

En desarrollo, con Convex conectado y la app abierta en `localhost`, el QR usa la IP de tu red local para que un teléfono en la misma Wi-Fi pueda entrar. Más detalles del modelo de sesión en [convex/README.md](convex/README.md).

## Comandos

| Comando | Resultado |
| --- | --- |
| `npm run dev` | Servidor Vite accesible en la red local. |
| `npm run typecheck` | Comprobación de TypeScript. |
| `npm test` | Pruebas de Vitest: decks, reglas en vivo, transportes y funciones de Convex. |
| `npm run build` | TypeScript y build de Vite en `dist/client`. |
| `npm run preview` | Vista local del build. |
| `npm run convex:dev` | Configura y sincroniza el backend de desarrollo. |
| `npm run convex:deploy` | Despliega funciones y esquema a producción. |

## Publicar

### Vercel

`vercel.json` configura Vite, la salida `dist/client` y las reescrituras de `/slides/`, `/deck/`, `/present/`, `/screen/` y `/join/` para que los enlaces directos funcionen. Configurá `VITE_CONVEX_URL`, `VITE_WORKSPACE_SLUG` y `VITE_PUBLIC_URL` en el proyecto de Vercel antes de compilar. Con el repositorio conectado, cada pull request trae su vista previa: así cada speaker ve su deck publicado antes de integrarlo.

### Backend

Desplegá Convex con `npm run convex:deploy` y usá la URL de producción en `VITE_CONVEX_URL`. Desplegar Convex no publica la web, y editar slides no requiere desplegar Convex. Otro hosting necesita servir `index.html` para las rutas de la app.

## Estructura

- `src/brand/`: evento, speakers, bots de Devin (`bots.ts`, `DevinBot.tsx`), paleta (`hexes.ts`), logos y símbolo de Devin (`Hex.tsx`).
- `src/decks/kit/`: kit de slides (`layouts.tsx`, `talk.tsx` con `defineTalk` e `imageSlides`, `kit.css` con bots animados y entradas).
- `src/decks/apertura/`: deck de apertura. `src/decks/tu-charla/`: charla de ejemplo.
- `src/decks/talks.ts`: orden de la agenda.
- `src/pages/` y `src/components/`: biblioteca, presentador, proyección y público.
- `src/live/` y `convex/`: sesiones, reglas y transportes local/Convex.
- `public/brand/`: logos oficiales. `public/talks/<slug>/`: slides exportadas. `public/speakers/`: retratos.
- `.agents/skills/devin-slides/`: skill para que Devin u otro agente arme charlas.
