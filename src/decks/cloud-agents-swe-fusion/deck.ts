import { speakers, speakerColor } from "../../brand/speakers";
import { holdingCoverSlide } from "../kit/talk";
import type { Deck, SlideDefinition } from "../types";
import {
  BotsResultadoSlide,
  BotsSlide,
  CierreSlide,
  CloudTimelineSlide,
  CloudVmSlide,
  FusionHowSlide,
  FusionLocalResultadoSlide,
  FusionLocalSlide,
  GpuLimpiezaSlide,
  GpuSlide,
  GpuStreamResultadoSlide,
  GpuStreamSlide,
  HoySlide,
  IntroSlide,
  PalancasSlide,
  PortadaSlide,
  PreguntaSlide,
  RiesgosSlide,
  StatementSlide,
  Swe2ResultadoSlide,
  Swe2Slide,
  SweLineageSlide,
  VeraRubinResultadoSlide,
  VeraRubinSlide,
} from "./Slides";

/** Speaker notes: the timing and the bullets of the original script, one per line. */
const notes = (timing: string, lines: string[], extra: Partial<NonNullable<SlideDefinition["speakerNotes"]>> = {}) => ({
  timing,
  script: lines.map((line) => `• ${line}`).join("\n"),
  ...extra,
});

const speaker = speakers.walter;

/**
 * «Devin by Cognition: cloud agents, modelos SWE y Fusion», de Walter Morales:
 * las 18 slides del artifact original, con sus textos, fuentes y notas, sobre
 * la línea de «Devin for Solo Founders». Cada «Adivinen» que el artifact
 * revelaba con un clic es aquí una slide de pregunta y otra de respuesta.
 * Antes va la portada de espera compartida (00).
 */
export const cloudAgentsDeck: Deck = {
  slug: "cloud-agents-swe-fusion",
  title: "Devin by Cognition: cloud agents, modelos SWE y Fusion",
  description:
    "La ingeniería debajo del agente, en tres palancas: el runtime donde corre (microVMs y GPUs), los modelos que Cognition entrena en ese mismo runtime y cómo orquesta el trabajo con Bots y Fusion.",
  category: "Cloud agents",
  duration: "10 min",
  accent: speakerColor(speaker),
  speaker,
  firstSlideNumber: 0,
  slides: [
    holdingCoverSlide,
    {
      slug: "intro",
      title: "Devin",
      kicker: "Apertura · 0:10",
      component: IntroSlide,
      guide: { intro: "Bienvenido a la charla de Walter Morales sobre la ingeniería que tiene Devin debajo." },
      speakerNotes: notes("0:00–0:10 · 10 s", [
        "La animación del logo (5 s) arranca sola al llegar a esta slide y termina quieta en el logo. No hables encima.",
        "Avanzá → portada.",
      ]),
    },
    {
      slug: "portada",
      title: "Cloud agents, modelos SWE y Fusion",
      kicker: "Portada · 0:15",
      component: PortadaSlide,
      guide: {
        intro: "La ingeniería debajo del agente: microVMs, GPUs, modelos propios y orquestación.",
        takeaway: "Seguí la charla desde acá. Usá las flechas para leer a tu ritmo y «Volver al vivo» para alcanzar al presentador.",
      },
      speakerNotes: notes("0:10–0:25 · 15 s", [
        "Presentate en una línea: Walter Morales, co-founder de Ai Labs y MediConecto.",
        "«Todos acá ya usan agentes. No vengo a venderles Devin: vengo a mostrarles la ingeniería que tiene debajo.»",
        "Fuentes: blogs de Cognition y devin.ai, sus docs y CoreWeave. Lo digo cuando aplica.",
      ]),
    },
    {
      slug: "hoy",
      title: "Cuatro superficies, un mismo runtime",
      kicker: "Devin hoy · 0:25",
      component: HoySlide,
      guide: {
        intro: "Devin salió en marzo de 2024; Windsurf entró en julio de 2025 y hoy es Devin Desktop. Un agente, cuatro puertas: nube, IDE, terminal y las herramientas del equipo.",
        sections: [
          { title: "Devin Cloud", body: "Sesiones en VMs propias: Linux, Windows, macOS y, desde diciembre, con GPU." },
          { title: "Devin Desktop", body: "La siguiente generación de Windsurf, con varios agentes a la vista." },
          { title: "Devin CLI", body: "Arranca local y hace handoff de la sesión a la nube." },
          { title: "Slack, Teams, Linear", body: "Sesiones que arrancan desde un issue, una mención o un horario." },
        ],
        takeaway: "Hoy: runtime, modelos y orquestación.",
      },
      speakerNotes: notes("0:25–0:50 · 25 s", [
        "Contexto rápido: Devin salió en marzo de 2024; Windsurf entró en julio de 2025 y hoy es Devin Desktop.",
        "Un agente, cuatro puertas: nube, IDE, terminal y las herramientas del equipo. Todas caen en el mismo runtime.",
        "Hoy no voy por features: voy por runtime, modelos y orquestación.",
      ]),
    },
    {
      slug: "pregunta",
      title: "Mismos modelos para todos. ¿Dónde está la diferencia?",
      kicker: "La pregunta de hoy · 0:15",
      component: PreguntaSlide,
      guide: { intro: "Si todos tenemos acceso a los mismos modelos frontier, ¿qué diferencia a un agente de otro?" },
      question: {
        id: "cloud-agents-paralelo",
        prompt: "¿Corrés hoy más de un agente en paralelo?",
        type: "poll",
        options: [
          { id: "laptop", label: "Sí, en mi laptop" },
          { id: "nube", label: "Sí, en la nube" },
          { id: "todavia-no", label: "Todavía no" },
        ],
      },
      speakerNotes: notes(
        "0:50–1:05 · 15 s",
        [
          "Pregunta en voz alta: si todos tenemos acceso a los mismos modelos frontier, ¿qué diferencia a un agente de otro?",
          "Manos arriba: ¿quién corre hoy más de un agente en paralelo? ¿En su laptop o en la nube? Comentá lo que ves.",
        ],
        { interaction: "Abrir la encuesta «¿Corrés hoy más de un agente en paralelo?»." },
      ),
    },
    {
      slug: "palancas",
      title: "Las tres palancas de Devin",
      kicker: "Las tres palancas · 0:10",
      component: PalancasSlide,
      guide: {
        intro: "La respuesta de Walter, en tres palancas: el runtime donde corre, los modelos que entrenan ellos mismos y cómo orquestan el trabajo.",
        sections: [
          { title: "Palanca 1 · Runtime", body: "Una microVM por sesión, con snapshots y, desde diciembre, GPU." },
          { title: "Palanca 2 · Modelos", body: "Familia SWE, entrenada con RL dentro de sus propias VMs." },
          { title: "Palanca 3 · Orquestación", body: "Bots que lideran flotas y Fusion: dos modelos en una tarea." },
        ],
      },
      speakerNotes: notes("1:05–1:15 · 10 s", [
        "Mi respuesta, en tres palancas: el runtime donde corre, los modelos que entrenan ellos mismos y cómo orquestan el trabajo.",
      ]),
    },
    {
      slug: "cloud-vm",
      title: "Una microVM por sesión, no un contenedor",
      kicker: "Palanca 1 · Runtime · 0:40",
      component: CloudVmSlide,
      guide: {
        intro: "Cada sesión de Devin es una microVM con su propio kernel. Snapshots a nivel hipervisor: si una sesión espera un CI, se suspende y retoma con los procesos vivos.",
        sections: [
          { title: "Kernel propio", body: "Un contenedor comparte el kernel del host: un escape puede alcanzar a los vecinos." },
          { title: "Snapshots en el hipervisor", body: "Memoria, procesos y filesystem." },
          { title: "Orquestación", body: "Miles de VMs concurrentes, sin cómputo encendido mientras una sesión espera." },
        ],
        takeaway: "Fuente: Cognition, «What we learned building cloud agents», abril de 2026.",
      },
      speakerNotes: notes("1:15–1:55 · 40 s", [
        "Primera palanca, el runtime. Cada sesión de Devin es una microVM con su propio kernel, no un contenedor.",
        "El argumento de Cognition es aislamiento: un contenedor comparte kernel con el host y con los vecinos.",
        "Snapshots a nivel hipervisor: memoria, procesos y filesystem. Miren la grilla: las sesiones que esperan un CI se suspenden y retoman con los procesos vivos.",
        "Orquestar miles de VMs concurrentes les llevó más de tres trimestres; el hipervisor, más de un año.",
        "Ojo con una excepción que vemos ahora: las sesiones con GPU no pueden hacer este snapshot de memoria.",
      ]),
    },
    {
      slug: "gpu",
      title: "Una NVIDIA T4 entera por sesión",
      kicker: "Palanca 1 · GPU · 0:50",
      component: GpuSlide,
      guide: {
        intro: "Desde el 2 de diciembre, las VMs de Devin Cloud tienen GPU: una NVIDIA T4 de 16 GB, entera para la sesión, por PCI passthrough. El guest corre el driver estándar de NVIDIA.",
        sections: [
          { title: "VFIO", body: "El VMM controla la tarjeta desde userspace." },
          { title: "IOMMU", body: "El DMA solo alcanza la memoria de su VM." },
          { title: "NUMA", body: "CPUs del mismo socket que la tarjeta." },
          { title: "Trade-off", body: "Una sesión con GPU duerme a disco: conserva archivos, pierde procesos." },
        ],
        takeaway: "Fuente: devin.ai/blog, «Devin gets a GPU», 2 de diciembre de 2026.",
      },
      speakerNotes: notes("1:55–2:45 · 50 s", [
        "Lo más nuevo, del 2 de diciembre: las VMs de Devin Cloud tienen GPU. Una NVIDIA T4 de 16 GB, entera para la sesión, no emulada ni compartida.",
        "Técnica: PCI passthrough. El host le entrega la tarjeta completa a una VM, y el guest corre el driver estándar de NVIDIA.",
        "El viaje de ida y vuelta entra paso por paso: el driver deja el input en RAM → escribe a un registro por MMIO, mapeado directo al guest, así que el VMM no interviene → la T4 lee por DMA → escribe el resultado.",
        "Las piezas: VFIO para controlar el dispositivo desde userspace; IOMMU para que el DMA no salga de la memoria de esa VM; NUMA: reclaman la tarjeta antes de asignar CPUs, para no cruzar el interconnect entre sockets.",
        "El trade-off: como la tarjeta accede a la memoria del guest, esa memoria queda fija y el estado de la GPU no entra en el snapshot. Una sesión con GPU duerme a disco: conserva archivos y cambios, pierde procesos.",
        "Devin sabe si su máquina tiene GPU y puede pedir una a mitad de sesión (reinicia la máquina).",
      ]),
    },
    {
      slug: "gpu-limpieza",
      title: "Zero-trust: cada T4 se limpia antes de reusarse",
      kicker: "Palanca 1 · Limpieza · 0:40",
      component: GpuLimpiezaSlide,
      guide: {
        intro: "Cuando la sesión termina, la T4 vuelve a un pool compartido. Antes de reusarla, el host la resetea, pone en cero toda la memoria, la relee y verifica el ECC. Cualquier falla saca la tarjeta del pool.",
        takeaway: "El mismo criterio que con las microVMs: ningún estado cruza de una sesión a otra.",
      },
      speakerNotes: notes("2:45–3:25 · 40 s", [
        "Las tarjetas son físicas y finitas: cuando la sesión termina, la T4 vuelve a un pool compartido y la próxima sesión usa el mismo hardware.",
        "Pregunta a la sala: ¿alcanza con un reset de PCIe para que el siguiente tenant no lea nada? Escuchá. Respuesta: no. Hay trabajos (CUDA Leaks; Maurice et al.) que muestran VRAM y memoria on-chip sobreviviendo entre contextos y VMs.",
        "Los pasos entran uno por uno: se marca sucia al reclamarla → corre → reset y VM de verificación sin red → kernel PTX que pone en cero la shared memory, ceros en toda la VRAM y relectura → ECC: si estaba apagado lo reactiva y vuelve a verificar → falla cerrada: cualquier discrepancia saca la tarjeta del pool.",
        "Es el mismo criterio que con las microVMs: ningún estado cruza de una sesión a otra.",
      ]),
    },
    {
      slug: "gpu-stream",
      title: "De VNC a H.264, capturado y codificado en la GPU",
      kicker: "Palanca 1 · Stream · 0:25",
      component: GpuStreamSlide,
      guide: {
        intro: "Tener GPU no alcanza si no podés ver lo que renderiza. El escritorio pasó de VNC a video H.264, capturado y comprimido en la propia tarjeta y enviado por QUIC.",
        sections: [
          { title: "Video, no tiles", body: "H.264 manda diferencias entre frames; el browser lo decodifica por hardware con WebCodecs." },
          { title: "Todo en la tarjeta", body: "En Linux, NvFBC captura el frame en VRAM y NVENC lo comprime ahí." },
          { title: "QUIC, no TCP", body: "WebTransport sobre UDP: un paquete perdido no congela el stream." },
        ],
      },
      speakerNotes: notes("3:25–3:50 · 25 s", [
        "Tener GPU no alcanza si después no podés ver lo que renderiza. El escritorio de Devin iba por VNC, que manda tiles como imágenes fijas: con una cámara 3D que se mueve, re-codifica la pantalla entera en cada frame.",
        "Lo cambiaron por H.264, que codifica diferencias entre frames, decodificado en el browser por hardware con WebCodecs. Salió del stream que ya tenían para el escritorio de Mac.",
        "Captura, en las máquinas Linux: NvFBC toma el frame en la GPU y NVENC lo comprime ahí mismo. Antes copiaban cada frame a RAM: con la GPU bajo carga pesada, unos 24 ms por frame, con techo de ~41 fps.",
        "Pregunta a la sala: ¿cuántas veces menos datos cruzan a RAM? Escuchá y avanzá.",
      ]),
    },
    {
      slug: "gpu-stream-resultado",
      title: "520× menos datos por frame",
      kicker: "Palanca 1 · Stream · 0:20",
      component: GpuStreamResultadoSlide,
      guide: {
        intro: "520× menos datos cruzan a la RAM por frame: de 12.6 MB sin comprimir a 24 KB de video.",
        sections: [
          { title: "Máquina CPU → T4", body: "El mod de Minecraft pasa de ~1 a 60 fps." },
          { title: "Captura en CPU → en la tarjeta", body: "El 1% de gaps más lentos baja de 34 a 21 ms; la CPU del stream, de más de un core a unos pocos por ciento." },
        ],
        takeaway: "Fuente: devin.ai/blog, «Devin gets a GPU», 2 de diciembre de 2026.",
      },
      speakerNotes: notes("3:50–4:10 · 20 s", [
        "520×: de 12.6 MB a 24 KB.",
        "Dos comparaciones distintas. Máquina solo CPU contra T4: el mod de Minecraft pasa de ~1 a 60 fps. Captura en CPU contra captura en la tarjeta, ambas con GPU: el 1% de gaps más lentos baja de 34 a 21 ms y la CPU del stream, de más de un core a unos pocos por ciento.",
        "Red: WebTransport sobre QUIC, buffer adaptativo de 15 a 250 ms tomado de Moonlight. Trade-off honesto: el primer frame tarda 0.7 s, contra 0.1 en el camino por CPU.",
      ]),
    },
    {
      slug: "cloud-timeline",
      title: "2026: el runtime se volvió heterogéneo",
      kicker: "Palanca 1 · El año del runtime · 0:25",
      component: CloudTimelineSlide,
      guide: {
        intro: "De una VM Linux a una flota heterogénea: Linux, Windows, macOS, GPU y máquinas tuyas.",
        sections: [
          { title: "19 mar · Managed Devins", body: "Un Devin parte la tarea y la delega a otros, cada uno en su VM." },
          { title: "27 abr · Devin CLI", body: "Sesión local con handoff a un cloud agent." },
          { title: "21 jul · Outposts", body: "Comandos en máquinas tuyas, con conexión solo saliente; el loop sigue en Devin Cloud." },
          { title: "15 sep · macOS", body: "Hosts EC2 Mac con Virtualization.framework." },
          { title: "17 nov · Devin Bots", body: "Agentes persistentes que lideran flotas de Devins." },
          { title: "2 dic · GPU", body: "T4 por passthrough en Ubuntu y Windows." },
        ],
      },
      speakerNotes: notes("4:10–4:35 · 25 s", [
        "El año del runtime en una línea de tiempo.",
        "Marzo: Managed Devins, un Devin que delega a otros, cada uno en su VM. Abril: la CLI con handoff a la nube.",
        "Julio: Outposts. Los comandos corren en tus máquinas con conexión solo saliente, pero el loop del agente y la cola siguen en Devin Cloud.",
        "Septiembre: macOS sobre EC2 Mac con Virtualization.framework. Noviembre: Bots. Diciembre: GPU.",
        "El patrón: el mismo agente corre sobre runtimes muy distintos.",
      ]),
    },
    {
      slug: "swe-lineage",
      title: "Modelos propios, entrenados con RL dentro de las mismas VMs",
      kicker: "Palanca 2 · Modelos · 0:40",
      component: SweLineageSlide,
      guide: {
        intro: "La receta de Cognition: un buen modelo base de pesos abiertos y RL de punta a punta sobre tareas reales, en VMs como las del producto.",
        sections: [
          { title: "Base", body: "SWE-1.7 parte de Kimi K2.7; SWE-2 y SWE-2.1, de Kimi K3." },
          { title: "Entrenamiento", body: "Rollouts en VMs como las de Devin: su hipervisor «otterlink» escala a decenas de miles de máquinas." },
          { title: "Serving", body: "SWE-1.5 a 950 tok/s en Cerebras; SWE-grep mini, más de 2800 tok/s para traer contexto." },
        ],
        takeaway: "SWE-2.1, del 24 de noviembre, es el modelo actual.",
      },
      speakerNotes: notes("4:35–5:15 · 40 s", [
        "Segunda palanca: los modelos. La receta de Cognition: un buen modelo base de pesos abiertos y RL de punta a punta sobre tareas reales.",
        "Lo interesante: el RL corre en VMs como las del producto. Su hipervisor «otterlink» escala a decenas de miles de máquinas, y entrenan en clústeres GB200 NVL72.",
        "Serving: la velocidad es parte del producto. SWE-1.5 sale a 950 tokens por segundo en Cerebras, 13 veces más rápido que Sonnet 4.5. SWE-grep mini pasa los 2800 tok/s para recuperar contexto.",
        "La familia: un modelo nuevo cada pocos meses; desde SWE-1.7, sobre bases Kimi. SWE-2.1, del 24 de noviembre, es el actual, con una variante Cyber para Devin Security.",
      ]),
    },
    {
      slug: "vera-rubin",
      title: "Debajo de SWE-2: NVIDIA Vera Rubin NVL72",
      kicker: "Palanca 2 · Hardware · 0:20",
      component: VeraRubinSlide,
      guide: {
        intro: "Cognition es el primer cliente en correr cargas de producción en NVIDIA Vera Rubin NVL72, en CoreWeave: entrenamiento, RL e inferencia en la misma plataforma.",
        sections: [{ title: "El rack", body: "72 GPUs Rubin y 36 CPUs Vera unidas por NVLink 6, 1400 TB/s de HBM4." }],
      },
      speakerNotes: notes("5:15–5:35 · 20 s", [
        "Y debajo de los modelos, más NVIDIA. Cognition es el primer cliente en correr cargas de producción en Vera Rubin NVL72, en CoreWeave. Ahí corren entrenamiento, RL e inferencia en la misma plataforma; en CoreWeave pasaron de capacidad puente a miles de GPUs.",
        "El rack: 72 GPUs Rubin y 36 CPUs Vera unidas por NVLink 6, 1400 TB/s de HBM4.",
        "Pregunta a la sala: ¿cuánto más throughput que GB200 en inferencia de SWE-2? Escuchá y avanzá.",
      ]),
    },
    {
      slug: "vera-rubin-resultado",
      title: "Hasta 4.8× más throughput",
      kicker: "Palanca 2 · Hardware · 0:15",
      component: VeraRubinResultadoSlide,
      guide: {
        intro: "Contra GB200 NVL72, a igual interactividad: hasta 4.8× de throughput total de tokens por GPU en inferencia de SWE-2, y 3.8× en tokens de salida para RL. Medido por Cognition.",
        takeaway: "Fuente: CoreWeave, «Cognition becomes first customer for NVIDIA Vera Rubin NVL72».",
      },
      speakerNotes: notes("5:35–5:50 · 15 s", [
        "Hasta 4.8× de throughput total de tokens por GPU. Y 3.8× en tokens de salida para RL, que es lo que genera las trayectorias de entrenamiento.",
        "«A igual interactividad» quiere decir con la misma velocidad por usuario: no es throughput comprado con latencia.",
        "La frase de Silas Alberti, de Cognition: en una carga agéntica donde cada paso espera al anterior, eso se acumula en trabajo real.",
      ]),
    },
    {
      slug: "swe-2",
      title: "Adivinen: ¿dónde queda SWE-2?",
      kicker: "Palanca 2 · SWE-2 · 0:10",
      component: Swe2Slide,
      guide: {
        intro: "FrontierCode 1.1 Main, % de tareas resueltas: GPT-6 Astra 53.3, Fable 5.1 50.9 y Kimi K3, la base de SWE-2, 44.2. ¿Dónde queda SWE-2?",
      },
      speakerNotes: notes("5:50–6:00 · 10 s", [
        "FrontierCode 1.1 Main: GPT-6 Astra 53.3, Fable 5.1 50.9, y Kimi K3, la base de SWE-2, 44.2. ¿Dónde queda SWE-2? Escuchá y avanzá.",
      ]),
    },
    {
      slug: "swe-2-resultado",
      title: "SWE-2: 50.0",
      kicker: "Palanca 2 · SWE-2 · 0:20",
      component: Swe2ResultadoSlide,
      guide: {
        intro: "SWE-2 resuelve el 50.0%: a menos de un punto de Fable 5.1 y casi 6 sobre su base. En el mismo benchmark, SWE-1.6 sacaba 9.4 y SWE-1.7, 42.3.",
        takeaway: "SWE-2.1 se reporta en FrontierCode 2.0, que es más difícil: 41.3, frente a 24.1 de SWE-2. Datos de Cognition, «Introducing SWE-2».",
      },
      speakerNotes: notes("6:00–6:20 · 20 s", [
        "50.0. A menos de un punto de Fable 5.1 y casi 6 sobre su base: eso es lo que suma el RL de Cognition.",
        "El salto en el mismo benchmark: 9.4, 42.3, 50.0. La versión medium de SWE-2 supera a SWE-1.7 con 58% menos turnos.",
        "SWE-2.1 se reporta en FrontierCode 2.0, que es más difícil. No mezclen escalas.",
      ]),
    },
    {
      slug: "bots",
      title: "Devin Bots: le das una meta y arma el equipo",
      kicker: "Palanca 3 · Orquestación · 0:20",
      component: BotsSlide,
      guide: {
        intro: "Devin Bots, desde el 17 de noviembre: un agente persistente, con memoria y herramientas propias, que lidera varios Devins en paralelo, cada uno en su VM, y entrega PRs para que tu equipo los revise.",
      },
      speakerNotes: notes("6:20–6:40 · 20 s", [
        "Tercera palanca: orquestación. Con un runtime así, el siguiente paso es la flota.",
        "Devin Bots, 17 de noviembre: un agente persistente, con memoria y herramientas propias, que lidera varios Devins en paralelo, cada uno en su VM.",
        "El flujo entra solo: señales → el Bot coordina → reparte a Devins → entregan PRs para revisión.",
        "Pregunta a la sala: ¿cuántos PRs mergeó un Bot de Android en 44 días? Escuchá y avanzá.",
      ]),
    },
    {
      slug: "bots-resultado",
      title: "1134 PRs en 44 días",
      kicker: "Palanca 3 · Orquestación · 0:20",
      component: BotsResultadoSlide,
      guide: {
        intro: "Un Bot de Android mergeó 1134 PRs en 44 días, con 183 mensajes del ingeniero. Un estudio de juegos, con unos 20 Bots, pasó de ~50 a 1900 PRs por semana.",
        takeaway: "Son casos que publica Cognition. Volumen no es calidad.",
      },
      speakerNotes: notes("6:40–7:00 · 20 s", [
        "1134, con 183 mensajes del ingeniero. Y un estudio de juegos: una persona con unos 20 Bots, de ~50 a 1900 PRs por semana.",
        "Casos de Cognition. Volumen no es calidad: lo retomo al final.",
      ]),
    },
    {
      slug: "fusion-how",
      title: "Fusion: uno decide, otro ejecuta",
      kicker: "Palanca 3 · Fusion · 0:40",
      component: FusionHowSlide,
      guide: {
        intro: "Fusion corre dos agentes en paralelo: un líder (modelo frontier) que decide el plan, lo ambiguo y la revisión final, y un sidekick (modelo más liviano) que ejecuta subtareas con su propio contexto.",
        sections: [
          { title: "Router", body: "Clasificadores livianos deciden cuándo volver al líder." },
          { title: "Cambia al compactar", body: "El modelo cambia cuando se compacta el contexto, donde el caché se invalida igual." },
          { title: "88%", body: "de los PRs internos mergeados los manejó solo el router." },
        ],
        takeaway: "Fuente: Cognition, «Devin Fusion», junio de 2026.",
      },
      speakerNotes: notes("7:00–7:40 · 40 s", [
        "Fusion, 29 de junio. La crítica de Cognition al model routing clásico: pasa benchmarks, pero no escribe código que mergearías.",
        "Su diseño: dos agentes en paralelo. El líder, un modelo frontier, se queda con el plan, la ambigüedad y la revisión final.",
        "Brief al sidekick, un modelo más liviano que ejecuta subtareas con su propio contexto; vuelve resultado y feedback.",
        "Los detalles: clasificadores livianos deciden cuándo volver al líder, y el cambio de modelo se hace al compactar el contexto, que es cuando el prompt cache se invalida de todos modos.",
        "Dato interno: el router solo manejó el 88% de los PRs mergeados por sus usuarios internos.",
      ]),
    },
    {
      slug: "fusion-local",
      title: "Mismo líder, con y sin sidekick",
      kicker: "Palanca 3 · Fusion · 0:15",
      component: FusionLocalSlide,
      guide: {
        intro: "Desde septiembre, en Devin Desktop y la CLI elegís los dos modelos. La prueba: el mismo líder, Fable 5.1, solo o con SWE-2 de sidekick, en cinco benchmarks. ¿El dúo saca más o menos?",
      },
      question: {
        id: "cloud-agents-duo",
        prompt: "¿El dúo saca más o menos que Fable 5.1 solo?",
        type: "poll",
        options: [
          { id: "mas", label: "Más" },
          { id: "menos", label: "Menos" },
          { id: "parejo", label: "Parejo" },
        ],
      },
      speakerNotes: notes(
        "7:40–7:55 · 15 s",
        [
          "Desde septiembre, en Devin Desktop y la CLI elegís vos los dos modelos.",
          "La prueba: el mismo líder, Fable 5.1, solo o con SWE-2 de sidekick, en cinco benchmarks.",
          "Pregunta a la sala: ¿el dúo saca más o menos? Pedí manos o abrí la encuesta, y avanzá.",
        ],
        { interaction: "Abrir la encuesta «¿El dúo saca más o menos que Fable 5.1 solo?»." },
      ),
    },
    {
      slug: "fusion-local-resultado",
      title: "Parejo: en tres baja un poco y en dos sube",
      kicker: "Palanca 3 · Fusion · 0:20",
      component: FusionLocalResultadoSlide,
      guide: {
        intro: "Parejo: con sidekick, el resultado baja un poco en tres benchmarks y sube en dos. La dupla que recomiendan, Opus 5.5 con GPT-6 Luna, saca 68.1 en el índice de agentes de código de Artificial Analysis.",
        takeaway: "«Fable delegaba antes y daba mejores briefs; Opus microgestionaba al sidekick.»",
      },
      speakerNotes: notes("7:55–8:15 · 20 s", [
        "Parejo: en tres baja un poco y en dos sube. El líder delega y el resultado queda muy cerca.",
        "La dupla que recomiendan: Opus 5.5 con GPT-6 Luna, 68.1 en el índice de Artificial Analysis.",
        "Lo que más me gustó: Fable delegaba antes y daba mejores briefs; Opus microgestionaba al sidekick. Igual que con personas: delegar bien es una habilidad.",
        "Si preguntan «¿y entonces para qué?»: Cognition lo justifica por eficiencia; hoy no entro en esos números, pero el post está en cognition.com/blog.",
      ]),
    },
    {
      slug: "riesgos",
      title: "Lo que yo miraría con lupa",
      kicker: "Cierre · 0:45",
      component: RiesgosSlide,
      guide: {
        intro: "Hasta acá, lo que dicen Cognition y sus partners. Esto es lo que Walter preguntaría antes de adoptarlo.",
        sections: [
          { title: "Volumen no es calidad", body: "1900 PRs por semana no dicen cuántos se mergearon sin retrabajo. Medí la tasa de aceptación." },
          { title: "Benchmarks del proveedor", body: "Casi todo lo de hoy lo publica Cognition o un partner. Corré tus propias evals." },
          { title: "La T4 no entrena modelos grandes", body: "16 GB, generación Turing: gráficos, juegos, CUDA y ML acotado." },
          { title: "Datos y aislamiento", body: "SOC 2 Type II; no entrenan con código de clientes, según Cognition. Con Outposts, el loop sigue en su nube." },
        ],
      },
      speakerNotes: notes("8:15–9:00 · 45 s", [
        "Hasta acá, lo que dicen Cognition y sus partners. Ahora lo que yo preguntaría antes de adoptarlo.",
        "Volumen no es calidad: el número que importa es cuántos PRs se mergean sin retrabajo.",
        "Casi todos los números de hoy son del proveedor o de un partner. Hay que correr evals propias.",
        "La T4 es una GPU Turing de 16 GB. Cognition la apunta a gráficos, juegos, ML y cómputo científico; sirve para desarrollar y probar, no para entrenar modelos grandes. Dicen que vienen más tipos.",
        "Datos: SOC 2 Type II y, según Cognition, no entrenan con código de clientes. Con Outposts los comandos corren en tu red, pero el loop del agente sigue en la nube de Devin. Y la revisión del PR sigue siendo de tu equipo.",
        "Controles: SSO desde Teams; roles y audit log en Enterprise.",
      ]),
    },
    {
      slug: "la-idea-de-fondo",
      title: "El modelo es la mitad. El resto es infraestructura.",
      kicker: "La idea de fondo · 0:15",
      component: StatementSlide,
      guide: {
        intro: "Si todos tienen los mismos modelos, la diferencia está en todo lo demás: microVMs con snapshots, GPUs que se verifican antes de reusarse, modelos entrenados en ese mismo runtime y un harness que reparte el trabajo.",
      },
      speakerNotes: notes("9:00–9:15 · 15 s", [
        "Volviendo a la pregunta del principio: si todos tienen los mismos modelos, la diferencia está en todo lo demás.",
        "El modelo es la mitad. El resto es infraestructura.",
      ]),
    },
    {
      slug: "preguntas",
      title: "Tres ideas, una por palanca",
      kicker: "Cierre · 0:45",
      component: CierreSlide,
      guide: {
        intro: "Tres ideas, una por palanca: el runtime es producto, los modelos entrenan donde trabajan y el harness también cuenta.",
        sections: [{ title: "Para probarlo en tu propio repo", body: "curl -fsSL https://cli.devin.ai/install.sh | bash" }],
        takeaway: "La conversación sigue después de las charlas con #DevinCommunity.",
      },
      speakerNotes: notes("9:15–10:00 · 45 s", [
        "Tres ideas, una por palanca.",
        "Runtime: microVMs con snapshots y ahora GPU por passthrough con limpieza zero-trust. Sin eso no hay flotas.",
        "Modelos: Cognition entrena con RL en el mismo runtime del producto, y lo sirve en hardware de punta. SWE-2 ya está a menos de un punto de Fable 5.1 en FrontierCode 1.1.",
        "Orquestación: Bots para flotas y Fusion para repartir una tarea entre dos modelos.",
        "Para probarlo, la CLI se instala con ese comando.",
        "¿Preguntas?",
      ]),
    },
  ],
};
