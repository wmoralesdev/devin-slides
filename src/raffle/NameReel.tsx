import { useEffect, useRef, useState } from "react";

/**
 * A vertical slot reel of names: it starts fast and slows to a crawl over the
 * last two or three names, so the room reads every candidate before the
 * winner (the strip's last name) settles in the middle row. Rows blur while
 * they move fast. Every name that crosses the middle calls `onTick`.
 */
export function NameReel({
  strip,
  duration,
  onTick,
  onDone,
  landed,
  compact = false,
}: {
  strip: string[];
  duration: number;
  onTick?: () => void;
  onDone: () => void;
  /** The winner is in place: the middle row celebrates. */
  landed: boolean;
  /** A smaller reel, one of several in a batch: one row with a hint of its neighbours. */
  compact?: boolean;
}) {
  const target = strip.length - 1;
  const [offset, setOffset] = useState(landed ? target : 0);
  const [speed, setSpeed] = useState(0);
  const callbacks = useRef({ onTick, onDone });
  callbacks.current = { onTick, onDone };

  useEffect(() => {
    if (landed) return;
    let frame = 0;
    let start: number | undefined;
    let previous = 0;
    let lastRow = 0;
    const step = (now: number) => {
      start ??= now;
      const t = Math.min((now - start) / duration, 1);
      // Cubic ease-out: most of the strip flies by, the last names crawl.
      const value = target * (1 - (1 - t) ** 3);
      setSpeed(value - previous);
      previous = value;
      setOffset(value);
      const row = Math.round(value);
      if (row !== lastRow) {
        lastRow = row;
        callbacks.current.onTick?.();
      }
      if (t < 1) frame = requestAnimationFrame(step);
      else {
        setSpeed(0);
        callbacks.current.onDone();
      }
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [strip, duration, target, landed]);

  const center = Math.round(offset);
  const rows = [];
  for (let i = Math.floor(offset) - 2; i <= Math.ceil(offset) + 2; i++) {
    if (i < 0 || i > target) continue;
    const distance = Math.abs(i - offset);
    const name = strip[i];
    const isWinner = landed && i === target;
    rows.push(
      <div
        key={i}
        className={`rf-reel-row ${isWinner ? "is-winner" : ""}`}
        style={{
          transform: `translate3d(0, calc(${i - offset} * var(--rf-row)), 0)`,
          opacity: Math.max(0, 1 - distance * 0.55),
          filter: speed > 0.12 ? `blur(${Math.min(speed * 0.5, 0.35)}cqw)` : undefined,
          fontSize: `${compact ? fitName(name, 3.4) : fitName(name)}cqw`,
        }}
        aria-hidden={i !== center}
      >
        <span>{name}</span>
      </div>,
    );
  }

  return (
    <div className={`rf-reel ${compact ? "is-compact" : ""} ${landed ? "is-landed" : ""}`}>
      <div className="rf-reel-band" aria-hidden="true" />
      {rows}
      <span className="sr-only" role="status">
        {landed ? `Ganador: ${strip[target]}` : ""}
      </span>
    </div>
  );
}

/** Font size (cqw) so a name fits the reel's width on one line. */
export function fitName(name: string, max = 5.4, width = 50) {
  return Math.min(max, width / (Math.max(name.length, 1) * 0.55));
}
