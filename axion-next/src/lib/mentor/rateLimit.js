// Simple in-memory limiter: LIMIT requests per WINDOW per client.
// Good enough for a single server instance; use a shared store (e.g. Redis) when scaling out.
const WINDOW_MS = 60_000;
const LIMIT = 8;
const hits = new Map();

export function allow(key) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);

  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return true;
}
