import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { DevinLogo } from "../../brand/Brand";
import { DevinBot } from "../../brand/DevinBot";
import type { BotId } from "../../brand/bots";
import { answer, d, rise, Stage, useLiveStage } from "./Stage";

/*
 * «Devin by Cognition: cloud agents, modelos SWE y Fusion», de Walter Morales.
 * Las 18 slides del artifact original, con la línea de «Devin for Solo Founders».
 * El artifact revelaba con clics; acá cada «Adivinen» es una slide de pregunta
 * y la siguiente muestra la respuesta en el mismo lugar.
 */

const FOLDER = "/talks/cloud-agents-swe-fusion";
const SPEAKER_BOT: BotId = "blossom";

function Kick({ n, children, step = 0, still = false }: { n: string; children: ReactNode; step?: number; still?: boolean }) {
  const props = rise(step, still, "kick");
  return (
    <div {...props}>
      <span className="n">{n}</span>
      {children}
    </div>
  );
}

function Arrow({ step, still = false }: { step: number; still?: boolean }) {
  return <span {...rise(step, still, "ca-arrow")} aria-hidden="true" />;
}

const LEVER_1 = "Palanca 1 · Runtime";
const LEVER_2 = "Palanca 2 · Modelos";
const LEVER_3 = "Palanca 3 · Orquestación";

/* ---------- 01 · Animación del logo ---------- */
export function IntroSlide() {
  return (
    <Stage n={1} tone="light" bare className="ca-intro">
      <IntroVideo />
    </Stage>
  );
}

function IntroVideo() {
  const live = useLiveStage();
  const video = useRef<HTMLVideoElement>(null);
  // If the browser refuses to play it, show where the animation ends instead of a gray slide.
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    el.currentTime = 0;
    el.play().catch(() => setBlocked(true));
    return () => el.pause();
  }, [live]);

  const still = (
    <img className="ca-intro-media" src={`${FOLDER}/intro-logo-final.webp`} alt="Logo de Devin: el símbolo y la palabra Devin" />
  );
  if (!live || blocked) return still;
  return (
    <>
      <video
        ref={video}
        className="ca-intro-media ca-intro-video"
        src={`${FOLDER}/intro-logo.mp4`}
        muted
        playsInline
        onError={() => setBlocked(true)}
        preload="auto"
        aria-label="Animación del logo de Devin: aparece el símbolo y luego se escribe la palabra Devin"
      />
      <div className="ca-intro-reduced">{still}</div>
    </>
  );
}

/* ---------- 02 · Portada ---------- */
export function PortadaSlide() {
  return (
    <Stage n={2} tone="dark" hideName className="ca-cover">
      <svg className="ca-cover-mark" viewBox="0 0 71 80" aria-hidden="true">
        <use href="#dsym" width="71" height="80" />
      </svg>
      <div className="ca-cover-text">
        <div className="a" style={d(0, { display: "flex", gap: 14, marginBottom: 54 })}>
          <span className="chip ink">Devin Meetup</span>
          <span className="chip">El Salvador · 12 dic 2026</span>
        </div>
        <p className="a ca-label k" style={d(1)}>
          Devin, de Cognition
        </p>
        <h1 className="a" style={d(2)}>
          Cloud agents, modelos SWE y&nbsp;<span className="it blue">Fusion</span>
        </h1>
        <p className="a sub ca-cover-sub" style={d(3)}>
          La ingeniería debajo del agente: microVMs, GPUs, modelos propios y orquestación.
        </p>
        <div className="a ca-cover-by" style={d(4)}>
          <span className="ca-cover-bot">
            <DevinBot bot={SPEAKER_BOT} label="El bot de Walter" />
          </span>
          <div>
            <b>Walter Morales</b>
            <span className="mono">Co-founder · Ai Labs y MediConecto</span>
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* ---------- 03 · Devin hoy ---------- */
const SURFACES = [
  { k: "Nube", name: "Devin Cloud", body: "Sesiones en VMs propias: Linux, Windows, macOS y, desde diciembre, con GPU." },
  { k: "IDE", name: "Devin Desktop", body: "La siguiente generación de Windsurf, con varios agentes a la vista." },
  { k: "Terminal", name: "Devin CLI", body: "Arranca local y hace handoff de la sesión a la nube." },
  { k: "Equipo", name: "Slack, Teams, Linear", body: "Sesiones que arrancan desde un issue, una mención o un horario." },
];

const AGENDA = ["Runtime: microVMs y GPUs", "Modelos: RL y hardware", "Orquestación: Bots y Fusion"];

export function HoySlide() {
  return (
    <Stage n={3} tone="light" className="ca-hoy">
      <Kick n="DIC 2026">Devin hoy</Kick>
      <h2 className="a" style={d(1)}>
        Cuatro superficies, <span className="it blue">un mismo runtime</span>
      </h2>
      <p className="a sub" style={d(2)}>
        Lanzado en marzo de 2024. Cognition compró Windsurf en julio de 2025 y en junio de 2026 lo convirtió en Devin Desktop.
      </p>
      <div className="ca-grid4">
        {SURFACES.map((s, i) => (
          <div key={s.name} className="a ca-card" style={d(3 + i)}>
            <p className="ca-label k">{s.k}</p>
            <h3 className="ca-name">{s.name}</h3>
            <p className="ca-body">{s.body}</p>
          </div>
        ))}
      </div>
      <div className="a ca-bottom ca-agenda" style={d(8)}>
        {AGENDA.map((item, i) => (
          <div key={item}>
            <span className="ca-label k">0{i + 1}</span>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </Stage>
  );
}

/* ---------- 04–05 · La pregunta y las tres palancas ---------- */
const LEVERS = [
  { k: LEVER_1, name: "Dónde corre", body: "Una microVM por sesión, con snapshots y, desde diciembre, GPU." },
  { k: LEVER_2, name: "Qué modelo piensa", body: "Familia SWE, entrenada con RL dentro de sus propias VMs." },
  { k: LEVER_3, name: "Cómo se reparte", body: "Bots que lideran flotas y Fusion: dos modelos en una tarea." },
];

function Pregunta({ n, reveal }: { n: number; reveal: boolean }) {
  return (
    <Stage n={n} tone="dark" className="ca-pregunta">
      <Kick n="?" still={reveal}>
        La pregunta de hoy
      </Kick>
      <h2 {...rise(1, reveal, "ca-q")}>
        Mismos modelos para todos.
        <br />
        <span className="it blue">¿Dónde está la diferencia?</span>
      </h2>
      <p {...rise(2, reveal, "ca-label k ca-hands")}>Manos arriba o en tu teléfono: ¿quién corre hoy más de un agente en paralelo?</p>
      <div className="ca-bottom">
        <p {...answer(0, reveal, "ca-label")}>Las tres palancas de Devin</p>
        <div className="ca-levers">
          {LEVERS.map((lever, i) => (
            <div key={lever.k} {...answer(1 + i, reveal, "ca-lever")}>
              <p className="ca-label k">{lever.k}</p>
              <h3 className="ca-name">{lever.name}</h3>
              <p className="ca-body">{lever.body}</p>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

export const PreguntaSlide = () => <Pregunta n={4} reveal={false} />;
export const PalancasSlide = () => <Pregunta n={5} reveal />;

/* ---------- 06 · Una microVM por sesión ---------- */
const VMS: Array<"on" | "sleep" | "wake"> = ["on", "sleep", "on", "wake", "on", "on", "sleep", "on", "wake", "on", "on", "sleep"];

export function CloudVmSlide() {
  return (
    <Stage n={6} tone="dark" className="ca-vm" source="Fuente: Cognition, «What we learned building cloud agents», abr 2026">
      <Kick n="01">{LEVER_1}</Kick>
      <h2 className="a" style={d(1)}>
        Una microVM por sesión, <span className="it blue">no un contenedor</span>
      </h2>
      <p className="a sub" style={d(2)}>
        Más de un año de trabajo en el hipervisor y más de tres trimestres en la orquestación, según Cognition.
      </p>
      <div className="ca-split">
        <div className="ca-rows">
          <div className="a ca-row" style={d(3)}>
            <p className="ca-row-name">Kernel propio</p>
            <p className="ca-body">Cada sesión corre su propio kernel. Un contenedor comparte el del host: un escape puede alcanzar a los vecinos.</p>
          </div>
          <div className="a ca-row" style={d(4)}>
            <p className="ca-row-name">Snapshots en el hipervisor</p>
            <p className="ca-body">Memoria, procesos y filesystem. Si espera un CI, la VM se suspende y luego retoma con los procesos vivos.</p>
          </div>
          <div className="a ca-row" style={d(5)}>
            <p className="ca-row-name">Orquestación</p>
            <p className="ca-body">Miles de VMs concurrentes, sin cómputo encendido mientras una sesión espera.</p>
          </div>
        </div>
        <div className="az ca-fleet" style={d(3)}>
          <div className="ca-vmgrid">
            {VMS.map((state, i) => (
              <p key={i} className={`ca-vm-tile ca-vm-${state}`} style={{ "--i": i } as CSSProperties}>
                S{String(i + 1).padStart(2, "0")}
              </p>
            ))}
          </div>
          <div className="ca-legend">
            <span>
              <i className="ca-sw ca-sw-on" /> Corriendo
            </span>
            <span>
              <i className="ca-sw ca-sw-off" /> Suspendida (snapshot)
            </span>
          </div>
        </div>
      </div>
    </Stage>
  );
}

/* ---------- 07 · Una T4 entera por sesión ---------- */
const TRIP = [
  { k: "01 · RAM", name: "El input", body: "El driver deja el input en la RAM del guest." },
  { k: "02 · MMIO", name: "El timbre", body: "Una escritura a un registro avisa a la T4.", lead: true },
  { k: "03 · DMA", name: "La ida", body: "La T4 lee el input directo de la RAM." },
  { k: "04 · DMA", name: "La vuelta", body: "La T4 escribe el resultado de vuelta." },
];

const GPU_TECH = [
  { k: "VFIO", body: "El VMM controla la tarjeta desde userspace." },
  { k: "IOMMU", body: "El DMA solo alcanza la memoria de su VM." },
  { k: "NUMA", body: "CPUs del mismo socket que la tarjeta." },
  { k: "Trade-off", body: "Duerme a disco: archivos sí, procesos no." },
];

export function GpuSlide() {
  return (
    <Stage n={7} tone="light" className="ca-gpu" source="Fuente: devin.ai/blog, «Devin gets a GPU», 2 dic 2026 · docs.devin.ai">
      <Kick n="01">{LEVER_1} · Nuevo, 2 dic 2026</Kick>
      <h2 className="a" style={d(1)}>
        Una NVIDIA T4 <span className="it blue">entera por sesión</span>
      </h2>
      <p className="a sub" style={d(2)}>
        16 GB de VRAM en sesiones Ubuntu o Windows, por PCI passthrough: el guest ve la tarjeta física y corre el driver estándar de NVIDIA.
      </p>
      <div className="ca-flow">
        {TRIP.map((step, i) => (
          <FlowNode key={step.k} step={3 + i * 2} arrow={i > 0} lead={step.lead} k={step.k} name={step.name} body={step.body} />
        ))}
      </div>
      <div className="ca-bottom ca-tech">
        {GPU_TECH.map((t, i) => (
          <div key={t.k} className="a" style={d(11 + i)}>
            <p className="ca-label k">{t.k}</p>
            <p className="ca-body">{t.body}</p>
          </div>
        ))}
      </div>
    </Stage>
  );
}

function FlowNode({
  step,
  arrow,
  lead = false,
  still = false,
  k,
  name,
  body,
  children,
}: {
  step: number;
  arrow: boolean;
  lead?: boolean;
  still?: boolean;
  k: string;
  name: string;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <>
      {arrow && <Arrow step={step - 1} still={still} />}
      <div {...rise(step, still, `ca-node ${lead ? "ca-node-lead" : ""}`)}>
        <p className="ca-label k">{k}</p>
        <h3 className="ca-name">{name}</h3>
        {body && <p className="ca-body">{body}</p>}
        {children}
      </div>
    </>
  );
}

/* ---------- 08 · Zero-trust ---------- */
const CLEANUP = [
  { k: "01 · Reclama", t: "La sesión la toma y queda marcada como sucia antes de arrancar el guest.", hot: true },
  { k: "02 · Corre", t: "La sesión usa la tarjeta completa, sola." },
  { k: "03 · Reset", t: "Al apagar, el host la resetea y la pasa a una VM de verificación sin red." },
  { k: "04 · Ceros", t: "Kernel PTX para la shared memory; ceros en toda la VRAM y relectura." },
  { k: "05 · ECC", t: "Si el ECC estaba apagado, lo reactiva, resetea y verifica otra vez." },
  { k: "06 · Libera", t: "Cualquier falla saca la tarjeta del pool. Si pasa, un último reset y queda libre.", hot: true },
];

export function GpuLimpiezaSlide() {
  return (
    <Stage n={8} tone="light" className="ca-clean" source="Fuente: devin.ai/blog, «Devin gets a GPU», 2 dic 2026">
      <Kick n="01">{LEVER_1}</Kick>
      <h2 className="a" style={d(1)}>
        Zero-trust: cada T4 <span className="it blue">se limpia antes de reusarse</span>
      </h2>
      <p className="a sub" style={d(2)}>
        ¿Alcanza con un reset de PCIe para que el siguiente tenant no lea nada?
      </p>
      <div className="az win dk ca-session" style={d(3)}>
        <div className="tb">
          <i className="r1" />
          <i className="r2" />
          <i className="r3" />
          <em>ciclo de vida de una T4 en el pool</em>
        </div>
        <div className="ca-steps">
          {CLEANUP.map((step, i) => (
            <div key={step.k} className={`a ca-step ${step.hot ? "ca-step-hot" : ""}`} style={d(5 + i * 3)}>
              <p className="ca-label">{step.k}</p>
              <p>{step.t}</p>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* ---------- 09–10 · Stream por GPU ---------- */
function GpuStream({ n, reveal }: { n: number; reveal: boolean }) {
  return (
    <Stage n={n} tone="dark" className="ca-stream" source="Fuente: devin.ai/blog, «Devin gets a GPU», 2 dic 2026">
      <Kick n="01" still={reveal}>
        {LEVER_1}
      </Kick>
      <h2 {...rise(1, reveal)}>
        De VNC a H.264, <span className="it blue">capturado y codificado en la GPU</span>
      </h2>
      <div className="ca-split ca-split-stream">
        <div className="ca-rows">
          <div {...rise(2, reveal, "ca-row")}>
            <p className="ca-row-name">Video, no tiles</p>
            <p className="ca-body">
              VNC re-codifica cada tile que cambia, y un juego los cambia todos 60 veces por segundo. H.264 manda diferencias; el browser lo decodifica por
              hardware con WebCodecs.
            </p>
          </div>
          <div {...rise(3, reveal, "ca-row")}>
            <p className="ca-row-name">Todo en la tarjeta</p>
            <p className="ca-body">En Linux, NvFBC captura el frame en VRAM y NVENC lo comprime ahí. Antes, con la GPU cargada, copiarlo a RAM tomaba ~24 ms.</p>
          </div>
          <div {...rise(4, reveal, "ca-row")}>
            <p className="ca-row-name">QUIC, no TCP</p>
            <p className="ca-body">WebTransport sobre UDP: un paquete perdido no congela el stream. Frames de más de 400 ms se descartan.</p>
          </div>
        </div>
        <div className="ca-guess">
          <p {...rise(5, reveal, "ca-label k")}>Adivinen: ¿cuántos menos datos cruzan a la RAM por frame?</p>
          <div {...answer(0, reveal)}>
            <p className="ca-big">520×</p>
            <p className="ca-body">12.6 MB sin comprimir → 24 KB de video</p>
          </div>
          <div {...answer(2, reveal, "ca-kvs")}>
            <div className="ca-kv">
              <p>Minecraft: máquina CPU → T4</p>
              <p className="ca-kv-v">~1 → 60 fps</p>
            </div>
            <p className="ca-label ca-kv-head">Captura en CPU → en la tarjeta</p>
            <div className="ca-kv">
              <p>1% de gaps más lentos</p>
              <p className="ca-kv-v">34 → 21 ms</p>
            </div>
            <div className="ca-kv">
              <p>CPU del stream</p>
              <p className="ca-kv-v">&gt;1 core → pocos %</p>
            </div>
          </div>
        </div>
      </div>
    </Stage>
  );
}

export const GpuStreamSlide = () => <GpuStream n={9} reveal={false} />;
export const GpuStreamResultadoSlide = () => <GpuStream n={10} reveal />;

/* ---------- 11 · El año del runtime ---------- */
const TIMELINE = [
  { date: "19 mar", name: "Managed Devins", body: "Un Devin parte la tarea y la delega a otros, cada uno en su VM." },
  { date: "27 abr", name: "Devin CLI", body: "Sesión local con handoff a un cloud agent." },
  { date: "21 jul", name: "Outposts", body: "Comandos en máquinas tuyas, con conexión solo saliente; el loop sigue en Devin Cloud." },
  { date: "15 sep", name: "macOS", body: "Hosts EC2 Mac con Virtualization.framework." },
  { date: "17 nov", name: "Devin Bots", body: "Agentes persistentes que lideran flotas de Devins." },
  { date: "2 dic", name: "GPU", body: "T4 por passthrough en Ubuntu y Windows." },
];

export function CloudTimelineSlide() {
  return (
    <Stage n={11} tone="light" className="ca-timeline" source="Fuente: cognition.com y devin.ai/blog">
      <Kick n="01">{LEVER_1}</Kick>
      <h2 className="a" style={d(1)}>
        2026: el runtime <span className="it blue">se volvió heterogéneo</span>
      </h2>
      <div className="ca-tl">
        {TIMELINE.map((item, i) => (
          <div key={item.name} className={`a ca-tl-item ${i === TIMELINE.length - 1 ? "ca-tl-now" : ""}`} style={d(2 + i)}>
            <span className="ca-tl-dot" />
            <p className="ca-label k">{item.date}</p>
            <h3 className="ca-tl-name">{item.name}</h3>
            <p className="ca-body">{item.body}</p>
          </div>
        ))}
      </div>
      <p className="a ca-bottom ca-takeaway" style={d(10)}>
        De una VM Linux a una flota heterogénea: <span className="it blue">Linux, Windows, macOS, GPU y máquinas tuyas.</span>
      </p>
    </Stage>
  );
}

/* ---------- 12 · Modelos propios ---------- */
const SWE_FAMILY = [
  { name: "SWE-1.5", note: "Oct 2025 · 950 tok/s" },
  { name: "SWE-1.6", note: "Abr 2026" },
  { name: "SWE-1.7", note: "Jul 2026 · Kimi K2.7" },
  { name: "SWE-2", note: "Sep 2026 · Kimi K3" },
  { name: "SWE-2 Flash", note: "Nov 2026 · 3× más rápido" },
  { name: "SWE-2.1", note: "24 nov · El actual", now: true },
];

export function SweLineageSlide() {
  return (
    <Stage n={12} tone="dark" className="ca-lineage" source="Fuente: cognition.com/blog (SWE-grep, SWE-1.5 a SWE-2.1)">
      <Kick n="02">{LEVER_2}</Kick>
      <h2 className="a" style={d(1)}>
        Modelos propios, <span className="it blue">entrenados con RL dentro de las mismas VMs</span>
      </h2>
      <div className="ca-cols3">
        <div className="a ca-col" style={d(2)}>
          <p className="ca-label k">Base</p>
          <h3 className="ca-name">Pesos abiertos</h3>
          <p className="ca-body">SWE-1.7 parte de Kimi K2.7; SWE-2 y SWE-2.1, de Kimi K3 (2.8T parámetros).</p>
        </div>
        <div className="a ca-col" style={d(3)}>
          <p className="ca-label k">Entrenamiento</p>
          <h3 className="ca-name">RL en el runtime real</h3>
          <p className="ca-body">Rollouts en VMs como las de Devin: su hipervisor «otterlink» escala a decenas de miles de máquinas.</p>
        </div>
        <div className="a ca-col" style={d(4)}>
          <p className="ca-label k">Serving</p>
          <h3 className="ca-name">Velocidad como feature</h3>
          <p className="ca-body">SWE-1.5 a 950 tok/s en Cerebras; SWE-grep mini, más de 2800 tok/s para traer contexto.</p>
        </div>
      </div>
      <div className="ca-bottom">
        <p className="a ca-label" style={d(6)}>
          La familia SWE
        </p>
        <div className="ca-chips">
          {SWE_FAMILY.map((model, i) => (
            <div key={model.name} className={`a ca-chip ${model.now ? "ca-chip-now" : ""}`} style={d(7 + i)}>
              <p className="ca-chip-name">{model.name}</p>
              <p className={`ca-label ${model.now ? "k" : ""}`}>{model.note}</p>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/* ---------- 13–14 · Vera Rubin ---------- */
const RACK = [
  { k: "GPUs Rubin", v: "72" },
  { k: "CPUs Vera", v: "36" },
  { k: "Interconexión", v: "NVLink 6" },
  { k: "Ancho HBM4", v: "1400 TB/s" },
];

function VeraRubin({ n, reveal }: { n: number; reveal: boolean }) {
  return (
    <Stage n={n} tone="light" className="ca-rubin" source="Fuente: CoreWeave, «Cognition becomes first customer for NVIDIA Vera Rubin NVL72»">
      <Kick n="02" still={reveal}>
        {LEVER_2}
      </Kick>
      <h2 {...rise(1, reveal)}>
        Debajo de SWE-2: <span className="it blue">NVIDIA Vera Rubin NVL72</span>
      </h2>
      <p {...rise(2, reveal, "sub")}>Primer cliente en producción sobre Vera Rubin NVL72, en CoreWeave.</p>
      <div className="ca-split ca-split-panel">
        <div className="ca-guess">
          <p {...rise(3, reveal, "ca-label k")}>Adivinen: ¿cuánto más throughput que GB200 NVL72 en inferencia de SWE-2?</p>
          <div {...answer(0, reveal)}>
            <p className="ca-big">4.8×</p>
            <p className="ca-body">hasta, en throughput total de tokens por GPU, inferencia de SWE-2</p>
          </div>
          <div {...answer(2, reveal)}>
            <p className="ca-big">3.8×</p>
            <p className="ca-body">en throughput de tokens de salida por GPU, en RL</p>
          </div>
        </div>
        <div {...rise(4, reveal, "ca-card ca-panel")}>
          <p className="ca-label k">El rack</p>
          <div className="ca-kvs">
            {RACK.map((row) => (
              <div key={row.k} className="ca-kv">
                <p>{row.k}</p>
                <p className="ca-kv-v">{row.v}</p>
              </div>
            ))}
          </div>
          <p className="ca-body ca-small">Contra GB200 NVL72, a igual interactividad. Medido por Cognition.</p>
        </div>
      </div>
    </Stage>
  );
}

export const VeraRubinSlide = () => <VeraRubin n={13} reveal={false} />;
export const VeraRubinResultadoSlide = () => <VeraRubin n={14} reveal />;

/* ---------- 15–16 · ¿Dónde queda SWE-2? ---------- */
const FRONTIER = [
  { name: "GPT-6 Astra", v: 53.3 },
  { name: "Fable 5.1", v: 50.9 },
  { name: "SWE-2", v: 50.0, hidden: true },
  { name: "Kimi K3 (su base)", v: 44.2 },
];

const SWE_PROGRESS = [
  { name: "SWE-1.6", v: "9.4" },
  { name: "SWE-1.7", v: "42.3" },
  { name: "SWE-2", v: "50.0", hot: true },
];

function Swe2({ n, reveal }: { n: number; reveal: boolean }) {
  return (
    <Stage n={n} tone="light" className="ca-swe2" source="Fuente: Cognition, «Introducing SWE-2», sep 2026 · datos del proveedor">
      <Kick n="02" still={reveal}>
        {LEVER_2}
      </Kick>
      <h2 {...rise(1, reveal)}>
        Adivinen: <span className="it blue">¿dónde queda SWE-2?</span>
      </h2>
      <div className="ca-split ca-split-panel">
        <div className="ca-chart">
          <p {...rise(2, reveal, "ca-label")}>FrontierCode 1.1 Main · % de tareas resueltas</p>
          {FRONTIER.map((row, i) => {
            const props = row.hidden ? answer(0, reveal, "ca-bar-row ca-bar-row-hot") : rise(3 + i, reveal, "ca-bar-row");
            return (
              <div key={row.name} {...props}>
                <p className="ca-bar-name">{row.hidden ? <b>{row.name}</b> : row.name}</p>
                <div className="ca-bar-track">
                  <i className="ca-bar" style={{ width: `${(row.v / 60) * 100}%` }} />
                </div>
                <p className="ca-bar-val">{row.hidden ? <b>{row.v.toFixed(1)}</b> : row.v.toFixed(1)}</p>
              </div>
            );
          })}
        </div>
        <div {...answer(3, reveal, "ca-card ca-panel")}>
          <p className="ca-label k">En el mismo benchmark</p>
          <div className="ca-kvs">
            {SWE_PROGRESS.map((row) => (
              <div key={row.name} className={`ca-kv ${row.hot ? "ca-kv-hot" : ""}`}>
                <p>{row.name}</p>
                <p className="ca-kv-v">{row.v}</p>
              </div>
            ))}
          </div>
          <p className="ca-body ca-small">SWE-2.1 (24 nov) se reporta en FrontierCode 2.0: 41.3, frente a 24.1 de SWE-2.</p>
        </div>
      </div>
    </Stage>
  );
}

export const Swe2Slide = () => <Swe2 n={15} reveal={false} />;
export const Swe2ResultadoSlide = () => <Swe2 n={16} reveal />;

/* ---------- 17–18 · Devin Bots ---------- */
const FLEET: BotId[] = ["octagon", "hexagon", "cloud"];

function Bots({ n, reveal }: { n: number; reveal: boolean }) {
  return (
    <Stage n={n} tone="light" className="ca-bots" source="Casos que publica Cognition · devin.ai/blog, nov 2026">
      <Kick n="03" still={reveal}>
        {LEVER_3}
      </Kick>
      <h2 {...rise(1, reveal)}>
        Devin Bots: <span className="it blue">le das una meta y arma el equipo</span>
      </h2>
      <div className="ca-flow">
        <FlowNode step={2} arrow={false} still={reveal} k="1 · Dispara" name="Señales" body="Slack, Linear, CI nocturno o un horario" />
        <FlowNode step={4} arrow still={reveal} lead k="2 · Coordina" name="Devin Bot" body="Persistente, con memoria y herramientas propias">
          <span className="ca-node-bot bob" style={{ "--r": "4deg" } as CSSProperties}>
            <DevinBot bot="gear" />
          </span>
        </FlowNode>
        <FlowNode step={6} arrow still={reveal} k="3 · Ejecutan" name="Devins">
          <div className="ca-pills">
            {FLEET.map((bot, i) => (
              <span key={bot} className="ca-pill">
                <span className="ca-pill-bot">
                  <DevinBot bot={bot} mood="boot" style={{ "--blink": `${i * 0.7}s` } as CSSProperties} />
                </span>
                Devin · VM {i < 2 ? i + 1 : "N"}
              </span>
            ))}
          </div>
        </FlowNode>
        <FlowNode step={8} arrow still={reveal} k="4 · Entrega" name="PRs" body="Listos para que tu equipo los revise" />
      </div>
      <div className="ca-bottom ca-stats">
        <p {...rise(9, reveal, "ca-label k")}>Adivinen: ¿cuántos PRs mergeó un Bot de Android en 44 días?</p>
        <div {...answer(0, reveal, "ca-stat")}>
          <p className="ca-stat-num">1134</p>
          <p className="ca-body">PRs mergeados por ese Bot en 44 días</p>
        </div>
        <div {...answer(1, reveal, "ca-stat")}>
          <p className="ca-stat-num">183</p>
          <p className="ca-body">mensajes del ingeniero en ese mismo periodo</p>
        </div>
        <div {...answer(3, reveal, "ca-stat")}>
          <p className="ca-stat-num">50 → 1900</p>
          <p className="ca-body">PRs por semana: un estudio de juegos con ~20 Bots</p>
        </div>
      </div>
    </Stage>
  );
}

export const BotsSlide = () => <Bots n={17} reveal={false} />;
export const BotsResultadoSlide = () => <Bots n={18} reveal />;

/* ---------- 19 · Fusion ---------- */
export function FusionHowSlide() {
  return (
    <Stage n={19} tone="dark" className="ca-fusion" source="Fuente: Cognition, «Devin Fusion», jun 2026">
      <Kick n="03">{LEVER_3}</Kick>
      <h2 className="a" style={d(1)}>
        Fusion: <span className="it blue">uno decide, otro ejecuta</span>
      </h2>
      <p className="a sub" style={d(2)}>
        Dos agentes en paralelo, cada uno con sus herramientas y su contexto. La pregunta difícil es cuándo cambiar de modelo.
      </p>
      <div className="ca-fx">
        <div className="a ca-fx-box ca-fx-lead" style={d(3)}>
          <p className="ca-label k">Líder · modelo frontier</p>
          <h3 className="ca-name">Decide</h3>
          <p className="ca-body">El plan, cómo leer lo ambiguo y la revisión final.</p>
        </div>
        <div className="ca-fx-mid">
          <div className="a ca-fx-link" style={d(5)}>
            <p className="ca-label">Brief de cada tarea</p>
            <span className="ca-fx-line ca-fx-out" />
          </div>
          <div className="a ca-fx-link" style={d(8)}>
            <span className="ca-fx-line ca-fx-back" />
            <p className="ca-label">Resultado y feedback</p>
          </div>
        </div>
        <div className="a ca-fx-box" style={d(6)}>
          <p className="ca-label">Sidekick · modelo más liviano</p>
          <h3 className="ca-name">Ejecuta</h3>
          <p className="ca-body">Subtareas acotadas, cada una con su propio contexto.</p>
        </div>
      </div>
      <div className="ca-bottom ca-cols3 ca-cols3-tight">
        <div className="a ca-col" style={d(10)}>
          <h3 className="ca-name">Router</h3>
          <p className="ca-body">Clasificadores livianos deciden cuándo volver al líder.</p>
        </div>
        <div className="a ca-col" style={d(11)}>
          <h3 className="ca-name">Cambia al compactar</h3>
          <p className="ca-body">El modelo cambia cuando se compacta el contexto, donde el caché se invalida igual.</p>
        </div>
        <div className="a ca-col" style={d(12)}>
          <h3 className="ca-name blue">88%</h3>
          <p className="ca-body">de los PRs internos mergeados los manejó solo el router.</p>
        </div>
      </div>
    </Stage>
  );
}

/* ---------- 20–21 · Mismo líder, con y sin sidekick ---------- */
const BENCHMARKS = [
  { name: "DeepSWE 1.1", solo: 64.3, duo: 63.1 },
  { name: "Terminal-Bench 4.0", solo: 57.6, duo: 56.1 },
  { name: "SWE-Atlas QnA", solo: 64.8, duo: 65.9 },
  { name: "Vals Code Migration", solo: 54.6, duo: 57.3 },
  { name: "FrontierCode 1.1 Ext.", solo: 63.6, duo: 63.5 },
];

function FusionLocal({ n, reveal }: { n: number; reveal: boolean }) {
  return (
    <Stage
      n={n}
      tone="light"
      className="ca-duo"
      source="Fuente: Cognition, «Fusion in Devin Desktop & CLI», sep 2026 · con Artificial Analysis y Vals AI"
    >
      <Kick n="03" still={reveal}>
        {LEVER_3}
      </Kick>
      <h2 {...rise(1, reveal)}>
        Mismo líder, <span className="it blue">con y sin sidekick</span>
      </h2>
      <div className="ca-split ca-split-panel">
        <div>
          <p {...rise(2, reveal, "ca-label")}>Devin Desktop y CLI · sep 2026 · líder Fable 5.1 · sidekick SWE-2</p>
          <div {...rise(3, reveal, "ca-cmp")}>
            <div className="ca-cmp-row ca-cmp-head">
              <p className="ca-label">Benchmark</p>
              <p className="ca-label">Fable 5.1 solo</p>
              <p className="ca-label k">Con sidekick</p>
            </div>
            {BENCHMARKS.map((row, i) => {
              const delta = row.duo - row.solo;
              return (
                <div key={row.name} className="ca-cmp-row">
                  <p>{row.name}</p>
                  <p className="ca-cmp-num">{row.solo.toFixed(1)}</p>
                  <p {...answer(i, reveal, "ca-cmp-num ca-cmp-duo")}>
                    {row.duo.toFixed(1)}
                    <span className={`ca-delta ${delta >= 0 ? "ca-delta-up" : ""}`}>
                      {delta >= 0 ? "+" : "−"}
                      {Math.abs(delta).toFixed(1)}
                    </span>
                  </p>
                </div>
              );
            })}
          </div>
          <p {...rise(4, reveal, "ca-label k ca-duo-q")}>Adivinen: ¿el dúo saca más o menos que Fable solo?</p>
        </div>
        <div {...answer(6, reveal, "ca-card ca-panel")}>
          <p className="ca-label k">La dupla que recomiendan</p>
          <h3 className="ca-name">Opus 5.5 + GPT-6 Luna</h3>
          <p className="ca-body">68.1 en el índice de agentes de código de Artificial Analysis.</p>
          <p className="ca-quote">«Fable delegaba antes y daba mejores briefs; Opus microgestionaba al sidekick.»</p>
        </div>
      </div>
    </Stage>
  );
}

export const FusionLocalSlide = () => <FusionLocal n={20} reveal={false} />;
export const FusionLocalResultadoSlide = () => <FusionLocal n={21} reveal />;

/* ---------- 22 · Con lupa ---------- */
const RISKS = [
  { name: "Volumen no es calidad", body: "1900 PRs por semana no dicen cuántos se mergearon sin retrabajo. Medí la tasa de aceptación." },
  { name: "Benchmarks del proveedor", body: "Casi todo lo de hoy lo publica Cognition o un partner. Corré tus propias evals." },
  { name: "La T4 no entrena modelos grandes", body: "16 GB, generación Turing: gráficos, juegos, CUDA y ML acotado. Prometen más tipos de GPU." },
  { name: "Datos y aislamiento", body: "SOC 2 Type II; no entrenan con código de clientes, según Cognition. Con Outposts, el loop sigue en su nube." },
];

export function RiesgosSlide() {
  return (
    <Stage n={22} tone="dark" className="ca-risks" source="Fuente: devin.ai/enterprise, devin.ai/security, docs.devin.ai">
      <Kick n="!">Cierre</Kick>
      <h2 className="a" style={d(1)}>
        Lo que yo miraría <span className="it blue">con lupa</span>
      </h2>
      <div className="ca-grid2">
        {RISKS.map((risk, i) => (
          <div key={risk.name} className="a ca-card" style={d(2 + i * 2)}>
            <p className="ca-label k">0{i + 1}</p>
            <h3 className="ca-name">{risk.name}</h3>
            <p className="ca-body">{risk.body}</p>
          </div>
        ))}
      </div>
      <p className="a ca-bottom ca-body ca-controls" style={d(10)}>
        Controles: SSO desde el plan Teams; en Enterprise, además, roles personalizados y audit log.
      </p>
    </Stage>
  );
}

/* ---------- 23 · La idea de fondo ---------- */
export function StatementSlide() {
  return (
    <Stage n={23} tone="dark" className="ca-statement">
      <div className="ca-statement-body">
        <Kick n="→">La idea de fondo</Kick>
        <h2 className="a" style={d(1)}>
          El modelo es la mitad. <span className="it">El resto es infraestructura.</span>
        </h2>
        <p className="a ca-st-quote" style={d(3)}>
          MicroVMs con snapshots, GPUs que se verifican antes de reusarse, modelos entrenados en ese mismo runtime y un harness que reparte el trabajo.
        </p>
      </div>
    </Stage>
  );
}

/* ---------- 24 · Tres ideas y preguntas ---------- */
const IDEAS = [
  { name: "El runtime es producto", body: "MicroVMs con snapshots y GPU por passthrough: eso permite flotas como Bots." },
  { name: "Modelos que entrenan donde trabajan", body: "RL en las mismas VMs del producto; SWE-2 queda a menos de un punto de Fable 5.1." },
  { name: "El harness también cuenta", body: "Fusion reparte una tarea entre dos modelos y el resultado queda parejo." },
];

export function CierreSlide() {
  return (
    <Stage n={24} tone="dark" className="ca-close">
      <Kick n="FIN">Cierre</Kick>
      <h2 className="a" style={d(1)}>
        Tres ideas, <span className="it blue">una por palanca</span>
      </h2>
      <div className="ca-cols3">
        {IDEAS.map((idea, i) => (
          <div key={idea.name} className="a ca-col" style={d(2 + i)}>
            <p className="ca-idea-n">0{i + 1}</p>
            <h3 className="ca-name">{idea.name}</h3>
            <p className="ca-body">{idea.body}</p>
          </div>
        ))}
      </div>
      <div className="ca-bottom ca-close-row">
        <div className="a" style={d(6)}>
          <p className="ca-label">Para probarlo en tu propio repo</p>
          <p className="ca-cmd">
            <span className="ca-cmd-p">$</span> curl -fsSL https://cli.devin.ai/install.sh | bash
          </p>
        </div>
        <div className="a ca-close-q" style={d(7)}>
          <span className="ca-close-bot bob" style={{ "--r": "-4deg" } as CSSProperties}>
            <DevinBot bot={SPEAKER_BOT} label="El bot de Walter" />
          </span>
          <div>
            <h3>¿Preguntas?</h3>
            <DevinLogo className="dv-on-dark ca-close-logo" />
          </div>
        </div>
      </div>
    </Stage>
  );
}
