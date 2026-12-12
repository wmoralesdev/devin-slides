import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type CSSProperties } from "react";
import { ArrowsClockwise, ArrowsOut, FileArrowUp, SpeakerHigh, SpeakerSlash } from "@phosphor-icons/react";
import { OtterArt } from "../decks/kit/layouts";
import { HalftoneMark } from "../decks/backing/HalftoneMark";
import { EVENT } from "../brand/event";
import { isFullscreenShortcut } from "../components/keyboardShortcuts";
import { attendeesFromCsv, type Attendee } from "../raffle/csv";
import { pickOne, secureRandomInt } from "../raffle/draw";
import { NameReel, fitName } from "../raffle/NameReel";
import { launchConfetti } from "../raffle/confetti";
import { playFanfare, playTick, primeAudio } from "../raffle/sound";
import "../decks/backing/backing.css";
import "./raffle.css";

/** The backing's otter and halftone mark, smaller and to the left, leaving the right side to the draw. */
const MARK_AREA = { left: 0.285, top: 7 / 56.25, width: 0.11, height: (11 * 324) / 278 / 56.25 };
const STORAGE_KEY = "devin-slides:rifa";
const SPIN_MS = 6800;
const STRIP_LENGTH = 34;

type Spin = { slot: number; winner: Attendee; strip: string[] };
type Phase =
  | { kind: "ready" }
  | { kind: "spinning"; spin: Spin }
  | { kind: "revealed"; spin: Spin }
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
 * export; only checked-in guests enter), set how many winners, and reveal them
 * one by one: a slot reel of names that slows down, then confetti. Space or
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

  const spin = useCallback(
    (slot: number, from: Attendee[]) => {
      const winner = pickOne(from);
      if (!winner) {
        setError("No queda nadie más por sortear.");
        setPhase({ kind: "summary" });
        return;
      }
      setError("");
      primeAudio();
      setPhase({ kind: "spinning", spin: { slot, winner, strip: buildStrip(attendees, winner) } });
    },
    [attendees],
  );

  const landed = useCallback(
    (current: Spin) => {
      setWinners((list) => {
        const next = [...list];
        next[current.slot] = current.winner;
        return next;
      });
      setPhase({ kind: "revealed", spin: current });
      if (!muted) playFanfare();
      if (confettiRef.current && !prefersReducedMotion()) launchConfetti(confettiRef.current);
    },
    [muted],
  );

  const advance = useCallback(() => {
    if (phase.kind === "spinning" || attendees.length === 0) return;
    if (phase.kind === "ready") {
      setWinners([]);
      spin(0, eligible);
    } else if (phase.kind === "revealed") {
      if (winners.length < roundSize) spin(winners.length, pool);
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
      slot,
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

  const total = phase.kind === "spinning" || phase.kind === "revealed" ? Math.max(roundSize, winners.length) : roundSize;
  const shown = phase.kind === "spinning" ? winners.filter((_, i) => i !== phase.spin.slot) : phase.kind === "revealed" ? winners.filter((_, i) => i !== phase.spin.slot) : [];

  const primaryLabel =
    phase.kind === "ready"
      ? "Sortear"
      : phase.kind === "spinning"
        ? "Sorteando…"
        : phase.kind === "revealed"
          ? winners.length < roundSize
            ? "Siguiente ganador"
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
                  <ol className={`rf-winners ${winners.length > 4 ? "is-two-columns" : ""}`}>
                    {winners.map((winner, i) => (
                      <li key={`${winner.id}-${i}`} style={{ "--i": i } as CSSProperties}>
                        <span className="rf-winner-number">{String(i + 1).padStart(2, "0")}</span>
                        <span className="rf-winner-name" style={{ fontSize: `${fitName(winner.name, winners.length > 4 ? 2.4 : 3.4, winners.length > 4 ? 19 : 40)}cqw` }}>
                          {winner.name}
                        </span>
                        <button type="button" className="rf-redraw" onClick={() => redraw(i)} disabled={pool.length === 0}>
                          <ArrowsClockwise size={14} aria-hidden="true" />
                          No está
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : (
                <div className="rf-draw" key="draw">
                  <p className={`rf-eyebrow ${phase.kind === "revealed" ? "is-celebrating" : ""}`}>
                    {phase.kind === "revealed" ? "// ¡Felicidades!" : `// Ganador ${phase.spin.slot + 1} de ${total}`}
                  </p>
                  <NameReel
                    key={`${phase.spin.slot}-${phase.spin.winner.id}-${phase.spin.strip.length}-${phase.spin.strip[0]}`}
                    strip={phase.spin.strip}
                    duration={prefersReducedMotion() ? 400 : SPIN_MS}
                    landed={phase.kind === "revealed"}
                    onTick={muted ? undefined : playTick}
                    onDone={() => landed(phase.spin)}
                  />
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
