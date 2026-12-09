// ponytail: in-memory sliding window, per server instance; use a shared store (e.g. Redis)
// if the site ever runs on several instances.
const hits = new Map<string, number[]>();

/** True if `key` (an IP) already made `limit` submissions in the last `windowMs`; otherwise records this one. */
export function isRateLimited(key: string, limit = 5, windowMs = 10 * 60_000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear(); // bound memory under a flood of distinct IPs
  return false;
}
