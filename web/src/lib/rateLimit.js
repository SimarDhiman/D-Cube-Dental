/**
 * Minimal in-memory fixed-window limiter.
 *
 * Adequate for a single-instance clinic site alongside the honeypot field.
 * If this is ever deployed behind more than one instance, swap the Map for
 * Redis or Upstash — a per-process counter does not hold across replicas.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

const hits = globalThis.__dcubeRate || (globalThis.__dcubeRate = new Map());

export function rateLimit(key, { max = MAX_HITS, windowMs = WINDOW_MS } = {}) {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || now > entry.resetAt) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: max - 1, retryAfter: 0 };
  }

  entry.count += 1;

  if (entry.count > max) {
    return {
      allowed: false,
      remaining: 0,
      retryAfter: Math.ceil((entry.resetAt - now) / 1000),
    };
  }

  return { allowed: true, remaining: max - entry.count, retryAfter: 0 };
}

/** Best-effort client IP from the usual proxy headers. */
export function clientIp(request) {
  const fwd = request.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'unknown';
}

// Opportunistic sweep so the Map cannot grow without bound.
if (!globalThis.__dcubeRateSweep) {
  globalThis.__dcubeRateSweep = setInterval(() => {
    const now = Date.now();
    for (const [k, v] of hits) if (now > v.resetAt) hits.delete(k);
  }, WINDOW_MS).unref?.();
}
