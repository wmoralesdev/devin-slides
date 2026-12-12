/** A uniform integer in [0, max), from the browser's CSPRNG, without modulo bias. */
export function secureRandomInt(max: number, random: (buffer: Uint32Array) => Uint32Array = (b) => crypto.getRandomValues(b)): number {
  if (!Number.isInteger(max) || max <= 0) throw new RangeError("max must be a positive integer");
  const limit = Math.floor(0x1_0000_0000 / max) * max;
  const buffer = new Uint32Array(1);
  for (;;) {
    const value = random(buffer)[0];
    if (value < limit) return value % max;
  }
}

/** One item from the pool, uniformly, or undefined if it's empty. */
export function pickOne<T>(pool: readonly T[], random?: (buffer: Uint32Array) => Uint32Array): T | undefined {
  if (pool.length === 0) return undefined;
  return pool[secureRandomInt(pool.length, random)];
}
