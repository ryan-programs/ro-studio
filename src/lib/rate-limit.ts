/**
 * A small in-memory rate limit: at most `limit` submissions per visitor
 * address in `windowMs`. It is per server instance, which is enough for a
 * studio inquiry form; swap in a shared store (e.g. Upstash) if traffic grows.
 */
const hits = new Map<string, number[]>();

export function allow(key: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return true;
}
