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

/** Up to this many winners, one at a time; past it, in even batches of at most this many. */
const MAX_BATCH = 5;

/** 1 for small raffles; otherwise batches as even as possible: 20 → 5·5·5·5, 7 → 4·3, 11 → 4·4·3. */
export function batchSize(total: number) {
  if (total <= MAX_BATCH) return 1;
  return Math.ceil(total / Math.ceil(total / MAX_BATCH));
}
