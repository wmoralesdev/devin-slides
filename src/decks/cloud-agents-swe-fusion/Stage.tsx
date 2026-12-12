import { createContext, useContext, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ensureDefs } from "../devin-for-solo-founders/JosueSlide";
import "../devin-for-solo-founders/source/josue.css";
import "../devin-for-solo-founders/frame.css";
import "./cloud.css";

/*
 * Same stage as «Devin for Solo Founders» and «El turno de noche»: a
 * 1920×1080 slide scaled to whatever shows it, with the meetup bars on top
 * and bottom, and the slide's source just above the bottom bar.
 */

const WIDTH = 1920;
export const TOTAL = 24;

const LiveStage = createContext(false);
/** True on the stage that is presenting; thumbnails and previews get false. */
export const useLiveStage = () => useContext(LiveStage);

type StageProps = {
  /** 1-based position in the talk (slide 00 is the shared waiting cover). */
  n: number;
  tone: "light" | "dark";
  className?: string;
  /** Hides the speaker name in the bottom bar (cover). */
  hideName?: boolean;
  /** No bars, no progress: a full-bleed slide like the logo animation. */
  bare?: boolean;
  /** Where the slide's facts come from, shown above the bottom bar. */
  source?: string;
  children: ReactNode;
};

export function Stage({ n, tone, className = "", hideName = false, bare = false, source, children }: StageProps) {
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
    <div ref={root} className={`jl ca ${live ? "jl-live" : "jl-static"}`}>
      <div className="jl-stage" style={{ transform: `scale(${scale})` }}>
        <section className={`slide ${tone} active ${hideName ? "hide-l" : ""} ${className}`} aria-label={`Slide ${n} de ${TOTAL}`}>
          <LiveStage.Provider value={live}>{children}</LiveStage.Provider>
          {source && <p className="credit ca-src">{source}</p>}
          {!bare && (
            <>
              <div className="ch-top">
                <div className="l">
                  <svg viewBox="0 0 71 80" aria-hidden="true">
                    <use href="#dsym" width="71" height="80" />
                  </svg>
                  <span>Devin Meetup · El Salvador</span>
                </div>
                <div className="r">Cloud agents, SWE y Fusion</div>
              </div>
              <div className="ch-bot">
                <div className="l">
                  <b>Walter Morales</b>
                  <span>Ai Labs</span>
                </div>
                <div className="cnt">
                  {number} <span>/ {TOTAL}</span>
                </div>
              </div>
            </>
          )}
        </section>
        {!bare && <div className="jl-bar" style={{ width: `${(n / TOTAL) * 100}%` }} />}
      </div>
    </div>
  );
}

/** Entrance order, like the original deck's --d. */
export const d = (step: number, extra?: CSSProperties) => ({ "--d": step, ...extra }) as CSSProperties;

/**
 * Props for an element that enters with the slide. On an answer slide
 * (`still`), what was already on screen stays put instead of entering again.
 */
export const rise = (step: number, still = false, className = "", extra?: CSSProperties) => ({
  className: `${still ? "" : "a "}${className}`.trim(),
  style: still ? extra : d(step, extra),
});

/**
 * Props for the answer to a question asked on the slide before: it keeps its
 * place but stays hidden until the answer slide, where it enters.
 */
export const answer = (step: number, shown: boolean, className = "", extra?: CSSProperties) => ({
  className: `${shown ? "a" : "ca-hide"} ${className}`.trim(),
  style: shown ? d(step, extra) : extra,
  "aria-hidden": shown ? undefined : true,
});
