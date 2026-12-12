import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type CSSProperties } from "react";
import { ArrowsClockwise, ArrowsOut, FileArrowUp, SpeakerHigh, SpeakerSlash } from "@phosphor-icons/react";
import { OtterArt } from "../decks/kit/layouts";
import { HalftoneMark } from "../decks/backing/HalftoneMark";
import { EVENT } from "../brand/event";
import { isFullscreenShortcut } from "../components/keyboardShortcuts";
import { attendeesFromCsv, type Attendee } from "../raffle/csv";
import { batchSize, pickOne, secureRandomInt } from "../raffle/draw";
import { NameReel, fitName } from "../raffle/NameReel";
import { launchConfetti } from "../raffle/confetti";
import { playFanfare, playLand, playTick, primeAudio } from "../raffle/sound";
import "../decks/backing/backing.css";
import "./raffle.css";

/** The backing's otter and halftone mark, smaller and to the left, leaving the right side to the draw. */
const MARK_AREA = { left: 0.285, top: 7 / 56.25, width: 0.11, height: (11 * 324) / 278 / 56.25 };
const STORAGE_KEY = "devin-slides:rifa";
const SPIN_MS = 6800;
/** In a batch the first reel stops sooner and each next one waits a beat longer. */
const BATCH_FIRST_MS = 3800;
const BATCH_STAGGER_MS = 850;
const STRIP_LENGTH = 34;

type Spin = { slot: number; winner: Attendee; strip: string[] };
type Phase =
  | { kind: "ready" }
  | { kind: "spinning"; spins: Spin[] }
  | { kind: "revealed"; spins: Spin[] }
  | { kind: "summary" };


type Saved = {
  attendees: Attendee[];
  fileName: string;
  count: number;
  winners: Attendee[];
  pastWinners: string[];
  absent: string[];
};

function load(): Saved | undefined {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Saved) : undefined;
  } catch {
    return undefined;
  }
}

/** Names that fly by before the winner: random attendees, no name twice in a row. */
function buildStrip(attendees: Attendee[], winner: Attendee) {
  const strip: string[] = [];
  for (let i = 0; i < STRIP_LENGTH - 1; i++) {
    let name = attendees[secureRandomInt(attendees.length)].name;
    if (attendees.length > 1) {
      while (name === strip[strip.length - 1]) name = attendees[secureRandomInt(attendees.length)].name;
    }
    strip.push(name);
  }
  if (attendees.length > 1 && strip[strip.length - 1] === winner.name) {
    strip[strip.length - 1] = attendees.find((a) => a.name !== winner.name)!.name;
  }
  strip.push(winner.name);
  return strip;
}

const prefersReducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/**
 * /rifa: a raffle on the projector backing. Upload the guest list (Luma's CSV
 * export; only checked-in guests enter), set how many winners, and reveal them:
 * a slot reel of names that slows down, then confetti. Up to five winners come
 * one at a time; more come in batches of up to five reels that stop in turn. Space or
 * Enter advances. In the summary, a winner who isn't in the room can be
 * redrawn. The list stays in this tab only (sessionStorage), never on a server.
 */
export function RafflePage() {
  const saved = useMemo(load, []);
  const [attendees, setAttendees] = useState<Attendee[]>(saved?.attendees ?? []);
  const [fileName, setFileName] = useState(saved?.fileName ?? "");
  const [count, setCount] = useState(saved?.count ?? 3);
  const [winners, setWinners] = useState<Attendee[]>(saved?.winners ?? []);
  const [pastWinners, setPastWinners] = useState<string[]>(saved?.pastWinners ?? []);
  const [absent, setAbsent] = useState<string[]>(saved?.absent ?? []);
  const [phase, setPhase] = useState<Phase>(saved?.winners.length ? { kind: "summary" } : { kind: "ready" });
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState("");
  const [landedSlots, setLandedSlots] = useState<number[]>([]);
  const landedRef = useRef(0);
  const confettiRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const idle = useIdle(attendees.length > 0);

  useEffect(() => {
    const data: Saved = { attendees, fileName, count, winners, pastWinners, absent };
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Private mode or full storage: the raffle still works in memory.
    }
  }, [attendees, fileName, count, winners, pastWinners, absent]);

  const taken = useMemo(() => new Set([...pastWinners, ...absent, ...winners.map((w) => w.id)]), [pastWinners, absent, winners]);
  const pool = useMemo(() => attendees.filter((a) => !taken.has(a.id)), [attendees, taken]);
  const eligible = useMemo(() => attendees.filter((a) => !pastWinners.includes(a.id) && !absent.includes(a.id)), [attendees, pastWinners, absent]);
  const roundSize = Math.max(1, Math.min(count, eligible.length));

  /** Draws one distinct winner per slot from `from` and starts their reels. */
  const spin = useCallback(
    (slots: number[], from: Attendee[]) => {
      const left = [...from];
      const spins: Spin[] = [];
      for (const slot of slots) {
        const winner = pickOne(left);
        if (!winner) break;
        left.splice(left.indexOf(winner), 1);
        spins.push({ slot, winner, strip: buildStrip(attendees, winner) });
      }
      if (spins.length === 0) {
        setError("No queda nadie más por sortear.");
        setPhase({ kind: "summary" });
        return;
      }
      setError("");
      primeAudio();
      landedRef.current = 0;
      setLandedSlots([]);
      setPhase({ kind: "spinning", spins });
    },
    [attendees],
  );

  /** A reel stopped: a click for it, and once the whole batch is in, the celebration. */
  const landed = useCallback(
    (current: Spin, spins: Spin[]) => {
      landedRef.current += 1;
      setLandedSlots((list) => [...list, current.slot]);
      if (landedRef.current < spins.length) {
        if (!muted) playLand();
        return;
      }
      setWinners((list) => {
        const updated = [...list];
        for (const s of spins) updated[s.slot] = s.winner;
        return updated;
      });
      setPhase({ kind: "revealed", spins });
      if (!muted) playFanfare();
      if (confettiRef.current && !prefersReducedMotion()) launchConfetti(confettiRef.current);
    },
    [muted],
  );

  const advance = useCallback(() => {
    if (phase.kind === "spinning" || attendees.length === 0) return;
    const nextSlots = (from: number) => {
      const size = Math.min(batchSize(roundSize), roundSize - from);
      return Array.from({ length: size }, (_, i) => from + i);
    };
    if (phase.kind === "ready") {
      setWinners([]);
      spin(nextSlots(0), eligible);
    } else if (phase.kind === "revealed") {
      if (winners.length < roundSize) spin(nextSlots(winners.length), pool);
      else setPhase({ kind: "summary" });
    } else {
      // Another round, for the next prize: today's winners sit it out.
      setPastWinners((list) => [...list, ...winners.map((w) => w.id)]);
      setWinners([]);
      setPhase({ kind: "ready" });
    }
  }, [phase, attendees.length, spin, eligible, winners, roundSize, pool]);

  const redraw = (slot: number) => {
    const missing = winners[slot];
    setAbsent((list) => [...list, missing.id]);
    spin(
      [slot],
      pool.filter((a) => a.id !== missing.id),
    );
  };

  const reset = () => {
    setWinners([]);
    setPastWinners([]);
    setAbsent([]);
    setError("");
    setPhase({ kind: "ready" });
  };

  const onFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const list = attendeesFromCsv(await file.text());
    if (list.length === 0) {
      setError("No encontré nombres en ese CSV.");
      return;
    }
    setAttendees(list);
    setFileName(file.name);
    reset();
  };

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if (isFullscreenShortcut(event)) {
        event.preventDefault();
        toggleFullscreen();
        return;
      }
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, button, select, textarea, label")) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === " " || event.key === "Enter" || event.key === "ArrowRight") {
        event.preventDefault();
        advance();
      } else if (event.key.toLowerCase() === "m") {
        setMuted((value) => !value);
      }
    };
    window.addEventListener("keydown", keydown);
    return () => window.removeEventListener("keydown", keydown);
  }, [advance]);

  const total = Math.max(roundSize, winners.length);
  const drawing = phase.kind === "spinning" || phase.kind === "revealed" ? phase.spins : [];
  const isBatch = drawing.length > 1;
  const drawingSlots = new Set(drawing.map((s) => s.slot));
  // One at a time, the earlier winners wait below the reel; batches show a count instead.
  const shown = isBatch ? [] : winners.filter((_, i) => !drawingSlots.has(i));
  const first = drawing[0]?.slot ?? 0;
  const last = drawing[drawing.length - 1]?.slot ?? 0;
  const drawLabel = isBatch ? `// Ganadores ${first + 1}–${last + 1} de ${total}` : `// Ganador ${first + 1} de ${total}`;
  const columns = winners.length > 10 ? 3 : winners.length > 4 ? 2 : 1;

  const primaryLabel =
    phase.kind === "ready"
      ? "Sortear"
      : phase.kind === "spinning"
        ? "Sorteando…"
        : phase.kind === "revealed"
          ? winners.length < roundSize
            ? batchSize(roundSize) > 1
              ? "Siguiente grupo"
              : "Siguiente ganador"
            : "Ver ganadores"
          : "Otra ronda";

  return (
    <div className={`rf-page ${idle ? "is-idle" : ""}`} data-slide-theme="dark">
      <main className="rf-screen">
        <div className="slide-stage active-stage rf-canvas" data-slide-theme="dark" data-motion-state="running" data-motion-enabled="true">
          <section className="slide-canvas dv-slide bk-slide rf-slide" data-slide-theme="dark" aria-label={`Rifa · ${EVENT.name}`}>
            <HalftoneMark src="/brand/ailabs/ailabs-iso.svg" area={MARK_AREA} />
            <OtterArt x={6} y={7} w={19} d={1} />
            <div className="rf-brand">
              <p className="rf-eyebrow">// Rifa</p>
              <p className="rf-event">
                {EVENT.name} {EVENT.edition}
                <br />
                <span>{EVENT.city}</span>
              </p>
            </div>

            <div className="rf-stage">
              {attendees.length === 0 ? (
                <div className="rf-intro">
                  <p className="rf-eyebrow">// Rifa en vivo</p>
                  <h1>¿Quién se lo lleva?</h1>
                  <p className="rf-hint">Subí la lista de asistentes para empezar</p>
                </div>
              ) : phase.kind === "ready" ? (
                <div className="rf-intro" key="ready">
                  <p className="rf-eyebrow">
                    // {roundSize} {roundSize === 1 ? "premio" : "premios"}
                  </p>
                  <p className="rf-count">{eligible.length}</p>
                  <p className="rf-count-label">personas en la rifa</p>
                  <p className="rf-hint">
                    <kbd>Espacio</kbd> para sortear
                  </p>
                </div>
              ) : phase.kind === "summary" ? (
                <div className="rf-summary" key="summary">
                  <p className="rf-eyebrow">// {winners.length === 1 ? "Ganador" : "Ganadores"}</p>
                  <ol className="rf-winners" data-columns={columns}>
                    {winners.map((winner, i) => (
                      <li key={`${winner.id}-${i}`} style={{ "--i": i } as CSSProperties}>
                        <span className="rf-winner-number">{String(i + 1).padStart(2, "0")}</span>
                        <span
                          className="rf-winner-name"
                          // One size for the whole list; in columns, long names wrap to a second line.
                          style={columns === 1 ? { fontSize: `${fitName(winner.name, 3.4, 40)}cqw` } : undefined}
                        >
                          {winner.name}
                        </span>
                        <button
                          type="button"
                          className="rf-redraw"
                          onClick={() => redraw(i)}
                          disabled={pool.length === 0}
                          aria-label={`${winner.name} no está: sortear otro`}
                          title="No está: sortear otro"
                        >
                          <ArrowsClockwise size={14} aria-hidden="true" />
                          {columns === 1 && "No está"}
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : (
                <div className="rf-draw" key="draw">
                  <p className={`rf-eyebrow ${phase.kind === "revealed" ? "is-celebrating" : ""}`}>
                    {phase.kind === "revealed" ? "// ¡Felicidades!" : drawLabel}
                  </p>
                  <div className={`rf-reels ${isBatch ? "is-batch" : ""}`}>
                    {phase.spins.map((s, i) => {
                      const reduced = prefersReducedMotion();
                      const duration = reduced ? 400 + i * 150 : isBatch ? BATCH_FIRST_MS + i * BATCH_STAGGER_MS : SPIN_MS;
                      return (
                        <NameReel
                          key={`${s.slot}-${s.winner.id}-${s.strip[0]}`}
                          strip={s.strip}
                          duration={duration}
                          compact={isBatch}
                          landed={phase.kind === "revealed" || landedSlots.includes(s.slot)}
                          // In a batch only the last reel ticks, or the clicks would blur into noise.
                          onTick={muted || i !== phase.spins.length - 1 ? undefined : playTick}
                          onDone={() => landed(s, phase.spins)}
                        />
                      );
                    })}
                  </div>
                  <ol className="rf-chips" aria-label="Ganadores hasta ahora">
                    {shown.map((winner) => (
                      <li key={winner.id}>{winner.name}</li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
      <canvas ref={confettiRef} className="rf-confetti" aria-hidden="true" />

      <footer className="rf-controls">
        <button type="button" className="button secondary" onClick={() => fileRef.current?.click()}>
          <FileArrowUp size={18} aria-hidden="true" />
          {attendees.length ? "Cambiar CSV" : "Subir CSV"}
        </button>
        <input ref={fileRef} type="file" accept=".csv,text/csv" hidden onChange={onFile} />
        <span className="rf-file">
          {attendees.length ? `${attendees.length} asistentes · ${fileName}` : "CSV de Luma u otro con columna de nombre"}
        </span>
        <label className="rf-number">
          <span>Ganadores</span>
          <input
            type="number"
            min={1}
            max={Math.max(1, eligible.length)}
            value={count}
            disabled={phase.kind !== "ready"}
            onChange={(event) => setCount(Math.max(1, Math.floor(Number(event.target.value) || 1)))}
          />
        </label>
        {error && (
          <span className="rf-error" role="alert">
            {error}
          </span>
        )}
        <div className="rf-actions">
          <button type="button" className="icon-button" onClick={() => setMuted((v) => !v)} aria-label={muted ? "Activar sonido" : "Silenciar"} title="Sonido (M)">
            {muted ? <SpeakerSlash size={18} /> : <SpeakerHigh size={18} />}
          </button>
          <button type="button" className="icon-button" onClick={toggleFullscreen} aria-label="Pantalla completa" title="Pantalla completa (⌘F)">
            <ArrowsOut size={18} />
          </button>
          <button type="button" className="button subtle" onClick={reset} disabled={phase.kind === "spinning" || attendees.length === 0}>
            Reiniciar
          </button>
          <button type="button" className="button primary" onClick={advance} disabled={phase.kind === "spinning" || attendees.length === 0}>
            {primaryLabel}
          </button>
        </div>
      </footer>
    </div>
  );
}

function toggleFullscreen() {
  if (document.fullscreenElement) void document.exitFullscreen();
  else void document.documentElement.requestFullscreen?.().catch(() => {});
}

/** True after a few seconds without mouse, touch or keyboard: the controls and cursor hide. */
function useIdle(enabled: boolean, delay = 2500) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    let timer = window.setTimeout(() => setIdle(true), delay);
    const wake = () => {
      setIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIdle(true), delay);
    };
    const events = ["pointermove", "pointerdown", "keydown", "focusin"] as const;
    for (const name of events) window.addEventListener(name, wake);
    return () => {
      window.clearTimeout(timer);
      for (const name of events) window.removeEventListener(name, wake);
    };
  }, [enabled, delay]);
  return enabled && idle;
}
