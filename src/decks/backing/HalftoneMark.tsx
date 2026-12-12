import { useEffect, useRef } from "react";

/**
 * The Ai Labs mark printed as a live halftone, ported from the ailabs.sv hero
 * (ailabs-web, src/components/halftone/halftone-canvas.tsx, with `story`): the
 * dots arrive scattered and settle into the mark, a light sweeps across and
 * leaves it in volume, then a signal crosses its nodes every few seconds.
 *
 * Differences from the site: no GSAP (plain rAF timelines with the same
 * timings and eases), no pointer ink (it's a projector backing), and the cell
 * size follows the mark's box so it scales with the slide. Inks come from CSS
 * on the element: `--ht-ink`, `--ht-accent` and, on paper, the `--ht-lit-*`
 * ramp; under `[data-slide-theme="dark"]` the ramp is off.
 */

/** Where the mark sits, as fractions of the canvas box. */
type Area = { left: number; top: number; width: number; height: number };

const ACCENT_BIAS = 28;
const SETTLE_SECONDS = 1.9;
const SETTLE_STAGGER = 0.45;
const SCATTER = 0.42;
const SETTLE_DELAY_SECONDS = 0.6;
const SIGNAL_SECONDS = 2.6;
const SIGNAL_REST_SECONDS = 6.5;
const SIGNAL_REACH = 3;
const SIGNAL_TAIL = 6;
const SIGNAL_EDGE = 2;
const SIGNAL_LEVELS = 10;
const TONE_LEVELS = 8;
const LIGHT_REST = { x: -0.6, y: -0.7 };
const LIGHT_HEIGHT = 0.55;
const LIGHT_FLOOR = 0.14;
const VOLUME_RELIEF = 2.2;
const LIGHT_SECONDS = 1.6;
const PAPER_RAMP = [0, 0.2, 0.45, 1];

function rampColor(ramp: string[], at: number) {
  const channels = (hex: string) => [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
  const end = PAPER_RAMP.findIndex((position) => at <= position);
  if (end <= 0) return ramp[0];
  const mix = (at - PAPER_RAMP[end - 1]) / (PAPER_RAMP[end] - PAPER_RAMP[end - 1]);
  const target = channels(ramp[end]);
  const [r, g, b] = channels(ramp[end - 1]).map((value, i) => Math.round(value + (target[i] - value) * mix));
  return `rgb(${r} ${g} ${b})`;
}

function smoothstep(a: number, b: number, v: number) {
  const t = Math.min(Math.max((v - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
}

/** GSAP's back.out(1.25). */
function backOut(t: number) {
  const c1 = 1.25;
  const c3 = c1 + 1;
  return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2;
}
/** GSAP's power2.inOut. */
function power2InOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}
/** GSAP's sine.inOut. */
function sineInOut(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

export function HalftoneMark({
  src,
  area,
  cellsAcross = 34,
  className = "",
}: {
  src: string;
  area: Area;
  /** Cells across the mark's width; the cell size follows the slide's scale. */
  cellsAcross?: number;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { left, top, width, height } = area;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;
    if (typeof IntersectionObserver !== "function" || typeof ResizeObserver !== "function") return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    let cell = 8;
    let cols = 0;
    let rows = 0;
    let w = 0;
    let h = 0;
    let base = new Float32Array(0);
    let accent = new Uint8Array(0);
    let normals = new Float32Array(0);
    let scatter = new Float32Array(0);
    let signalDistance = new Int32Array(0);
    let signalLength = 0;
    let image: HTMLImageElement | null = null;
    let colors = { ink: "", accent: "" };
    let paperRamp: string[] | null = null;
    let visible = false;
    let raf = 0;
    const mark = { x: 0, y: 0, width: 0, height: 0 };

    // The story as phases on one clock that only runs while on screen.
    const motion = {
      settle: reduced ? 1 : 0,
      light: reduced ? 1 : 0,
      lightX: LIGHT_REST.x,
      lightY: LIGHT_REST.y,
      signal: -1,
    };
    let clock = 0;
    let last = 0;
    const settleEnd = SETTLE_DELAY_SECONDS + SETTLE_SECONDS;
    const lightEnd = settleEnd + LIGHT_SECONDS;
    const signalStart = lightEnd + 2;
    const signalCycle = SIGNAL_SECONDS + SIGNAL_REST_SECONDS;

    function advance(t: number) {
      motion.settle = Math.min(Math.max((t - SETTLE_DELAY_SECONDS) / SETTLE_SECONDS, 0), 1);
      const lt = Math.min(Math.max((t - settleEnd) / LIGHT_SECONDS, 0), 1);
      const le = power2InOut(lt);
      motion.light = t < settleEnd ? 0 : le;
      motion.lightX = 1 + (LIGHT_REST.x - 1) * le;
      motion.lightY = 0.3 + (LIGHT_REST.y - 0.3) * le;
      if (t < signalStart) {
        motion.signal = -1;
      } else {
        const into = (t - signalStart) % signalCycle;
        motion.signal = into < SIGNAL_SECONDS ? sineInOut(into / SIGNAL_SECONDS) : -1;
      }
    }

    function readColors() {
      const style = getComputedStyle(wrap as HTMLElement);
      const dark = (wrap as HTMLElement).closest('[data-slide-theme="dark"]') !== null;
      paperRamp = dark
        ? null
        : [
            style.getPropertyValue("--ht-lit-high").trim(),
            style.getPropertyValue("--ht-lit-mid").trim(),
            style.getPropertyValue("--ht-lit-low").trim(),
            style.getPropertyValue("--ht-ink").trim(),
          ];
      colors = {
        ink: style.getPropertyValue("--ht-ink").trim() || style.color,
        accent: style.getPropertyValue("--ht-accent").trim() || style.color,
      };
    }

    function sample() {
      base = new Float32Array(cols * rows);
      accent = new Uint8Array(cols * rows);
      mark.x = left * w;
      mark.y = top * h;
      mark.width = width * w;
      mark.height = height * h;
      if (!image || !image.naturalWidth || cols < 1 || rows < 1) return;
      const { x: ax, y: ay, width: aw, height: ah } = mark;
      const scale = Math.min(aw / image.naturalWidth, ah / image.naturalHeight);
      const iw = image.naturalWidth * scale;
      const ih = image.naturalHeight * scale;
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      octx.drawImage(image, (ax + (aw - iw) / 2) / cell, (ay + (ah - ih) / 2) / cell, iw / cell, ih / cell);
      const data = octx.getImageData(0, 0, cols, rows).data;
      const raw = new Float32Array(cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        raw[i] = data[i * 4 + 3] / 255;
        if (raw[i] > 0.05 && data[i * 4 + 2] - data[i * 4] > ACCENT_BIAS) accent[i] = 1;
      }
      // A soft blur tapers the edges: big dots inside, small ones at the rim.
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          let sum = 0;
          let weight = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const r = row + dy;
              const c = col + dx;
              if (r < 0 || r >= rows || c < 0 || c >= cols) continue;
              const k = dx === 0 && dy === 0 ? 4 : dx === 0 || dy === 0 ? 2 : 1;
              sum += raw[r * cols + c] * k;
              weight += k;
            }
          }
          base[row * cols + col] = (sum / weight) ** 1.4;
        }
      }
      prepareStory();
      prepareVolume();
    }

    /** Reads the flat mark as a soft relief; what each dot faces is kept. */
    function prepareVolume() {
      const depth = new Float32Array(cols * rows);
      const at = (r: number, c: number) => (r < 0 || r >= rows || c < 0 || c >= cols ? 0 : depth[r * cols + c]);
      for (let i = 0; i < depth.length; i++) depth[i] = base[i] > 0.25 ? Infinity : 0;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = row * cols + col;
          if (depth[i] === 0) continue;
          depth[i] = Math.min(depth[i], at(row, col - 1) + 1, at(row - 1, col) + 1, at(row - 1, col - 1) + 1.41, at(row - 1, col + 1) + 1.41);
        }
      }
      for (let row = rows - 1; row >= 0; row--) {
        for (let col = cols - 1; col >= 0; col--) {
          const i = row * cols + col;
          if (depth[i] === 0) continue;
          depth[i] = Math.min(depth[i], at(row, col + 1) + 1, at(row + 1, col) + 1, at(row + 1, col + 1) + 1.41, at(row + 1, col - 1) + 1.41);
        }
      }
      let relief = depth.map((d) => Math.sqrt(d));
      const reliefAt = (source: Float32Array, r: number, c: number) =>
        r < 0 || r >= rows || c < 0 || c >= cols ? 0 : source[r * cols + c];
      for (let pass = 0; pass < 2; pass++) {
        const source = relief;
        relief = source.map((value, i) => {
          const row = Math.floor(i / cols);
          const col = i % cols;
          return (
            (value * 2 +
              reliefAt(source, row, col - 1) +
              reliefAt(source, row, col + 1) +
              reliefAt(source, row - 1, col) +
              reliefAt(source, row + 1, col)) /
            6
          );
        });
      }
      normals = new Float32Array(cols * rows * 3);
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = row * cols + col;
          const nx = ((reliefAt(relief, row, col - 1) - reliefAt(relief, row, col + 1)) / 2) * VOLUME_RELIEF;
          const ny = ((reliefAt(relief, row - 1, col) - reliefAt(relief, row + 1, col)) / 2) * VOLUME_RELIEF;
          const length = Math.hypot(nx, ny, 1);
          normals[i * 3] = nx / length;
          normals[i * 3 + 1] = ny / length;
          normals[i * 3 + 2] = 1 / length;
        }
      }
    }

    /** Where each dot starts its settle, and how far the signal is from it. */
    function prepareStory() {
      scatter = new Float32Array(cols * rows * 3);
      const reach = Math.max(mark.width, mark.height) * SCATTER;
      for (let i = 0; i < cols * rows; i++) {
        const angle = Math.random() * Math.PI * 2;
        const far = reach * (0.35 + Math.random() * 0.65);
        scatter[i * 3] = Math.cos(angle) * far;
        scatter[i * 3 + 1] = Math.sin(angle) * far;
        scatter[i * 3 + 2] = Math.random();
      }
      signalDistance = new Int32Array(cols * rows).fill(-1);
      signalLength = 0;
      let seed = -1;
      let seedScore = -Infinity;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          if (base[row * cols + col] > 0.3 && row - col > seedScore) {
            seedScore = row - col;
            seed = row * cols + col;
          }
        }
      }
      if (seed < 0) return;
      const queue = [seed];
      signalDistance[seed] = 0;
      for (const i of queue) {
        const row = Math.floor(i / cols);
        const col = i % cols;
        for (let dy = -SIGNAL_REACH; dy <= SIGNAL_REACH; dy++) {
          for (let dx = -SIGNAL_REACH; dx <= SIGNAL_REACH; dx++) {
            const r = row + dy;
            const c = col + dx;
            if (r < 0 || r >= rows || c < 0 || c >= cols) continue;
            const next = r * cols + c;
            if (signalDistance[next] >= 0 || base[next] < 0.03) continue;
            signalDistance[next] = signalDistance[i] + 1;
            signalLength = Math.max(signalLength, signalDistance[next]);
            queue.push(next);
          }
        }
      }
    }

    function resize() {
      if (!canvas || !ctx || !wrap) return;
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = Math.max(2, (width * w) / cellsAcross);
      cols = Math.ceil(w / cell);
      rows = Math.ceil(h / cell);
      sample();
      draw();
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      if (!base.length) return;
      const max = cell * 0.5;
      const paths = [new Path2D(), new Path2D()];
      const litPaths = [0, 1].map(() => Array.from({ length: SIGNAL_LEVELS }, () => new Path2D()));
      const settling = motion.settle < 1;
      const shading = !settling && normals.length === cols * rows * 3;
      const tones = shading ? Array.from({ length: TONE_LEVELS }, () => new Path2D()) : [];
      const shadows = new Path2D();
      const lampLength = Math.hypot(motion.lightX, motion.lightY, LIGHT_HEIGHT);
      const lampX = motion.lightX / lampLength;
      const lampY = motion.lightY / lampLength;
      const lampZ = LIGHT_HEIGHT / lampLength;
      const front = motion.signal >= 0 ? motion.signal * (signalLength + SIGNAL_TAIL) : -1;
      // Only the cells around the mark (plus its scatter) can hold a dot.
      for (let row = 0; row < rows; row++) {
        const y = (row + 0.5) * cell;
        for (let col = 0; col < cols; col++) {
          const i = row * cols + col;
          if (base[i] <= 0.03) continue;
          const x = (col + 0.5) * cell;
          const behind = front - signalDistance[i];
          const lit =
            front >= 0 && signalDistance[i] >= 0
              ? smoothstep(0, SIGNAL_EDGE, behind) * (1 - smoothstep(SIGNAL_EDGE, SIGNAL_TAIL, behind))
              : 0;
          if (shading && base[i] > 0.12) {
            const facing = normals[i * 3] * lampX + normals[i * 3 + 1] * lampY + normals[i * 3 + 2] * lampZ;
            const shade = Math.min(1, LIGHT_FLOOR + (1 - LIGHT_FLOOR) * smoothstep(0.15, 0.95, facing) + lit * 0.9);
            const tone = 1 - motion.light * (1 - shade);
            const home = max * smoothstep(0.08, 0.95, base[i]);
            const inkLevel = paperRamp ? 1 - motion.light * shade : tone;
            const dotR = home * (paperRamp ? 0.38 + 0.62 * inkLevel : 0.42 + 0.58 * tone);
            if (dotR < 0.35) continue;
            const target = accent[i] ? paths[1] : tones[Math.round(inkLevel * (TONE_LEVELS - 1))];
            target.moveTo(x + dotR, y);
            target.arc(x, y, dotR, 0, Math.PI * 2);
            if (motion.light > 0 && base[i] > 0.3) {
              const shadowR = cell * 0.26;
              const shadowX = x - lampX * cell * 1.6;
              const shadowY = y - lampY * cell * 2;
              shadows.moveTo(shadowX + shadowR, shadowY);
              shadows.arc(shadowX, shadowY, shadowR, 0, Math.PI * 2);
            }
            continue;
          }
          if (settling) {
            const t = Math.min(Math.max((motion.settle - scatter[i * 3 + 2] * SETTLE_STAGGER) / (1 - SETTLE_STAGGER), 0), 1);
            const eased = backOut(t);
            const home = max * smoothstep(0.08, 0.95, base[i]);
            const dotR = home * (0.45 + 0.55 * Math.min(t * 1.4, 1));
            if (dotR >= 0.35) {
              const target = paths[accent[i] ? 1 : 0];
              const dotX = x + scatter[i * 3] * (1 - eased);
              const dotY = y + scatter[i * 3 + 1] * (1 - eased);
              target.moveTo(dotX + dotR, dotY);
              target.arc(dotX, dotY, dotR, 0, Math.PI * 2);
            }
            continue;
          }
          // Rim dots outside the shaded body.
          const radius = max * smoothstep(0.08, 0.95, base[i] + lit * 0.55);
          if (radius < 0.35) continue;
          paths[accent[i] ? 1 : 0].moveTo(x + radius, y);
          paths[accent[i] ? 1 : 0].arc(x, y, radius, 0, Math.PI * 2);
          const level = Math.round(lit * SIGNAL_LEVELS) - 1;
          if (level >= 0) {
            const litPath = litPaths[accent[i] ? 0 : 1][level];
            litPath.moveTo(x + radius, y);
            litPath.arc(x, y, radius, 0, Math.PI * 2);
          }
        }
      }
      if (shading && motion.light > 0 && !paperRamp) {
        ctx.globalAlpha = 0.5 * motion.light;
        ctx.fillStyle = colors.accent;
        ctx.fill(shadows);
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = colors.ink;
      ctx.fill(paths[0]);
      ctx.fillStyle = colors.accent;
      ctx.fill(paths[1]);
      for (let level = 0; level < tones.length; level++) {
        if (paperRamp) {
          ctx.fillStyle = rampColor(paperRamp, level / (TONE_LEVELS - 1));
          ctx.fill(tones[level]);
          continue;
        }
        ctx.fillStyle = colors.accent;
        ctx.fill(tones[level]);
        ctx.globalAlpha = level / (TONE_LEVELS - 1);
        ctx.fillStyle = colors.ink;
        ctx.fill(tones[level]);
        ctx.globalAlpha = 1;
      }
      if (front >= 0) {
        for (let level = 0; level < SIGNAL_LEVELS; level++) {
          ctx.globalAlpha = (level + 1) / SIGNAL_LEVELS;
          ctx.fillStyle = colors.ink;
          ctx.fill(litPaths[0][level]);
          ctx.fillStyle = colors.accent;
          ctx.fill(litPaths[1][level]);
        }
        ctx.globalAlpha = 1;
      }
    }

    function frame(now: number) {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      clock += dt;
      advance(clock);
      draw();
      if (visible) raf = requestAnimationFrame(frame);
    }

    function wake() {
      if (!raf && visible && !reduced) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    }

    readColors();
    resize();

    image = new Image();
    image.decoding = "async";
    image.onload = () => {
      sample();
      draw();
    };
    image.src = src;

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(wrap);
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    // The presenter flips the slide's theme on an ancestor.
    const mo = new MutationObserver(() => {
      readColors();
      draw();
    });
    mo.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["data-slide-theme"] });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
    };
  }, [src, left, top, width, height, cellsAcross]);

  return (
    <div ref={wrapRef} aria-hidden="true" className={`bk-halftone ${className}`}>
      <canvas ref={canvasRef} />
    </div>
  );
}
