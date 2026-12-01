// Rate limit sliding window di memori: 5 kiriman per 10 menit per IP.
// Catatan HM-BE: di Vercel memori tidak dibagi antar instance. Untuk produksi
// skala besar, ganti dengan Upstash Redis / Vercel KV memakai antarmuka yang sama.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}
