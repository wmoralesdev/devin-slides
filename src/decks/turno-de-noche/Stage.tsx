import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ensureDefs } from "../devin-for-solo-founders/JosueSlide";
import "../devin-for-solo-founders/source/josue.css";
import "../devin-for-solo-founders/frame.css";
import "./turno.css";

/*
 * Same stage as «Devin for Solo Founders»: a 1920×1080 slide scaled to
 * whatever shows it, with the meetup bars on top and bottom.
 */

const WIDTH = 1920;
export const TOTAL = 21;

type StageProps = {
  /** 1-based, like the original deck. */
  n: number;
  tone: "light" | "dark";
  className?: string;
  /** Hides the speaker name in the bottom bar (cover and speaker slides). */
  hideName?: boolean;
  children: ReactNode;
};

export function Stage({ n, tone, className = "", hideName = false, children }: StageProps) {
  const root = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [live, setLive] = useState(false);

  useLayoutEffect(() => {
    ensureDefs();
    const el = root.current;
    if (!el) return;
    // Entrances and motion only play on a live stage; thumbnails show the finished slide.
    setLive(Boolean(el.closest(".active-stage")));
    const update = () => setScale(el.clientWidth / WIDTH);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const number = String(n).padStart(2, "0");
  return (
    <div ref={root} className={`jl tn ${live ? "jl-live" : "jl-static"}`}>
      <div className="jl-stage" style={{ transform: `scale(${scale})` }}>
        <section className={`slide ${tone} active ${hideName ? "hide-l" : ""} ${className}`} aria-label={`Slide ${n} de ${TOTAL}`}>
          {children}
          <div className="ch-top">
            <div className="l">
              <svg viewBox="0 0 71 80" aria-hidden="true">
                <use href="#dsym" width="71" height="80" />
              </svg>
              <span>Devin Meetup · El Salvador</span>
            </div>
            <div className="r">El turno de noche</div>
          </div>
          <div className="ch-bot">
            <div className="l">
              <b>Daniela Huezo</b>
              <span>Ai Labs</span>
            </div>
            <div className="cnt">
              {number} <span>/ {TOTAL}</span>
            </div>
          </div>
        </section>
        <div className="jl-bar" style={{ width: `${(n / TOTAL) * 100}%` }} />
      </div>
    </div>
  );
}

/** Entrance order, like the original deck's --d. */
export const d = (step: number, extra?: CSSProperties) => ({ "--d": step, ...extra }) as CSSProperties;
