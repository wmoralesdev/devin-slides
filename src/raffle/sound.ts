/**
 * Small Web Audio cues, no files: a click for every name that passes the
 * window (it slows down with the reel) and a short major arpeggio when the
 * winner lands. The context starts on the first draw, after a key or click.
 */
let audio: AudioContext | undefined;

function context() {
  if (typeof window === "undefined" || !("AudioContext" in window)) return undefined;
  audio ??= new AudioContext();
  if (audio.state === "suspended") void audio.resume();
  return audio;
}

function tone(ctx: AudioContext, frequency: number, start: number, duration: number, volume: number, type: OscillatorType) {
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

export function primeAudio() {
  context();
}

export function playTick() {
  const ctx = context();
  if (!ctx) return;
  tone(ctx, 1450, ctx.currentTime, 0.045, 0.06, "triangle");
}

export function playFanfare() {
  const ctx = context();
  if (!ctx) return;
  const now = ctx.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((frequency, i) => tone(ctx, frequency, now + i * 0.09, 0.5, 0.11, "triangle"));
  [523.25, 783.99, 1046.5].forEach((frequency) => tone(ctx, frequency, now + 0.38, 1.1, 0.06, "sine"));
}

/** One reel of a batch stopping: a short two-note chime. */
export function playLand() {
  const ctx = context();
  if (!ctx) return;
  const now = ctx.currentTime;
  tone(ctx, 783.99, now, 0.25, 0.08, "triangle");
  tone(ctx, 1174.66, now + 0.06, 0.35, 0.07, "triangle");
}
