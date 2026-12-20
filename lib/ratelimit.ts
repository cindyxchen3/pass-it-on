// Best-effort limiter. On serverless hosts each instance keeps its own counters,
// so this slows abuse down but is not a hard guarantee.
const hits = new Map<string, { n: number; t: number }>();
export function allow(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const h = hits.get(key);
  if (!h || now - h.t > windowMs) {
    hits.set(key, { n: 1, t: now });
    if (hits.size > 20000) for (const [k, v] of hits) if (now - v.t > windowMs) hits.delete(k);
    return true;
  }
  h.n++;
  return h.n <= max;
}
