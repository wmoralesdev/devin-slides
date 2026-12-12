/**
 * A celebration burst on a full-screen canvas: two cannons from the bottom
 * corners and a shower from the top, in Devin's palette. Paper pieces flutter
 * (they turn and sway as they fall) instead of flying like sparks.
 */
const COLORS = ["#00ec7e", "#f58e3a", "#a59dff", "#49b0ff", "#5dcfee", "#ffffff", "#ff8266"];

type Piece = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  shape: "rect" | "circle" | "strip";
  spin: number;
  angle: number;
  tilt: number;
  tiltSpeed: number;
  sway: number;
  life: number;
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function spawn(width: number, height: number, scale: number): Piece[] {
  const pieces: Piece[] = [];
  const make = (x: number, y: number, angle: number, speed: number): Piece => ({
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    size: rand(6, 12) * scale,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    shape: (["rect", "rect", "circle", "strip"] as const)[Math.floor(Math.random() * 4)],
    spin: rand(-0.2, 0.2),
    angle: rand(0, Math.PI * 2),
    tilt: rand(0, Math.PI * 2),
    tiltSpeed: rand(0.05, 0.14),
    sway: rand(0.6, 1.6),
    life: 0,
  });
  const cannon = 90;
  for (let i = 0; i < cannon; i++) {
    pieces.push(make(rand(-10, 30), height + 10, rand(-1.35, -0.85), rand(17, 30) * scale));
    pieces.push(make(width - rand(-10, 30), height + 10, rand(-2.3, -1.8), rand(17, 30) * scale));
  }
  for (let i = 0; i < 70; i++) {
    pieces.push(make(rand(0, width), rand(-height * 0.3, -10), Math.PI / 2, rand(1, 4) * scale));
  }
  return pieces;
}

export function launchConfetti(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const scale = Math.max(width / 1440, 0.6);
  let pieces = spawn(width, height, scale);
  let frame = 0;
  let last = performance.now();

  const step = (now: number) => {
    const dt = Math.min((now - last) / 16.67, 3);
    last = now;
    context.clearRect(0, 0, width, height);
    for (const p of pieces) {
      p.life += dt;
      p.vy += 0.42 * scale * dt;
      p.vx *= 0.985 ** dt;
      p.vy *= 0.985 ** dt;
      if (p.vy > 3.2 * scale) p.vy = 3.2 * scale;
      p.tilt += p.tiltSpeed * dt;
      p.angle += p.spin * dt;
      p.x += (p.vx + Math.sin(p.tilt) * p.sway * scale) * dt;
      p.y += p.vy * dt;
      const flip = Math.abs(Math.cos(p.tilt));
      context.save();
      context.translate(p.x, p.y);
      context.rotate(p.angle);
      context.scale(1, 0.25 + flip * 0.75);
      context.fillStyle = p.color;
      context.globalAlpha = p.life > 260 ? Math.max(0, 1 - (p.life - 260) / 60) : 1;
      if (p.shape === "circle") {
        context.beginPath();
        context.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        context.fill();
      } else if (p.shape === "strip") {
        context.fillRect(-p.size * 0.15, -p.size, p.size * 0.3, p.size * 2);
      } else {
        context.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
      }
      context.restore();
    }
    pieces = pieces.filter((p) => p.y < height + 40 && p.life < 320);
    if (pieces.length > 0) frame = requestAnimationFrame(step);
    else context.clearRect(0, 0, width, height);
  };
  frame = requestAnimationFrame(step);
  return () => {
    cancelAnimationFrame(frame);
    context.clearRect(0, 0, width, height);
  };
}
