import { headers } from "next/headers";

// In-memory sliding-window limiter. Each serverless instance keeps its own
// map, so this is a deterrent (it stops a rapid burst from one worker, and
// Vercel tends to route a given IP back to the same warm instance for a
// while) rather than a hard global guarantee - fine for a honeypot-adjacent
// defense on a single-admin contact form and login, not meant to replace a
// real WAF. Fails open: any unexpected error here must never block a
// legitimate request.
const buckets = new Map<string, number[]>();

// Keep the map from growing forever on a long-lived warm instance.
const MAX_TRACKED_KEYS = 5000;

export async function isRateLimited(
  scope: string,
  { max, windowMs }: { max: number; windowMs: number }
): Promise<boolean> {
  try {
    const ip = await clientIp();
    const key = `${scope}:${ip}`;
    const now = Date.now();
    const timestamps = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);

    if (timestamps.length >= max) {
      buckets.set(key, timestamps);
      return true;
    }

    timestamps.push(now);
    buckets.set(key, timestamps);

    if (buckets.size > MAX_TRACKED_KEYS) {
      const oldestKey = buckets.keys().next().value;
      if (oldestKey !== undefined) buckets.delete(oldestKey);
    }

    return false;
  } catch {
    return false;
  }
}

export async function clientIp(): Promise<string> {
  const h = await headers();
  // Vercel sets x-forwarded-for; the first entry is the original client.
  const forwarded = h.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return h.get("x-real-ip") ?? "unknown";
}
