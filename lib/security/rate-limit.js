const globalStore = globalThis;
const store = (globalStore.__varunRateLimits ??= new Map());
// In-memory fallback suitable for single-instance development. Use a shared edge/store limiter when horizontally scaling.
export function rateLimit(key, limit, windowMs) {
  const now = Date.now();
  if (store.size > 10_000)
    for (const [storedKey, value] of store) if (value.reset <= now) store.delete(storedKey);
  const entry = store.get(key);
  if (!entry || entry.reset <= now) {
    store.set(key, { count: 1, reset: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }
  entry.count++;
  return { allowed: entry.count <= limit, remaining: Math.max(0, limit - entry.count) };
}
export function requestKey(request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}
