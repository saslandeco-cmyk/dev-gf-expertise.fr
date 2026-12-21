// Server-side verification for Google reCAPTCHA v3. Score threshold of 0.5
// is Google's own documented default starting point - revisit if real
// submissions start getting rejected or spam keeps getting through.
const SCORE_THRESHOLD = 0.5;

export async function verifyRecaptcha(token: string, remoteIp?: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return true; // not configured - don't block submissions over a missing setup step
  if (!token) return false;

  const params = new URLSearchParams({ secret, response: token });
  if (remoteIp) params.set("remoteip", remoteIp);

  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
    });
    const data = (await res.json()) as { success: boolean; score?: number; action?: string };
    return data.success && (data.score ?? 0) >= SCORE_THRESHOLD;
  } catch {
    return true; // Google unreachable - don't block real visitors over it
  }
}
