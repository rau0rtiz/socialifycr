const enc = new TextEncoder();
const hex = (buf: ArrayBuffer) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');

export async function sha256Hex(s: string): Promise<string> {
  return hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
}

export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

/** POST firmado estilo Stripe: X-Socialify-Signature: t=<unix>,v1=<hex hmac(`${t}.${rawBody}`)> */
export async function postSigned(url: string, secret: string, payload: Record<string, unknown>, addForwardedAt = false, bearer: string | null = null) {
  if (addForwardedAt) payload.forwarded_at = new Date().toISOString();
  const rawBody = JSON.stringify(payload);
  const t = Math.floor(Date.now() / 1000);
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const v1 = hex(await crypto.subtle.sign('HMAC', key, enc.encode(`${t}.${rawBody}`)));
  const start = Date.now();
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Socialify-Signature': `t=${t},v1=${v1}`,
      ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}),
    },
    body: rawBody,
    signal: AbortSignal.timeout(8000),
  });
  await res.body?.cancel().catch(() => {});
  return { ok: res.ok, status: res.status, ms: Date.now() - start };
}
