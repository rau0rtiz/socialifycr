import { createClient } from 'npm:@supabase/supabase-js@2';

function safeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const x = enc.encode(a);
  const y = enc.encode(b);
  let diff = x.length ^ y.length;
  const len = Math.max(x.length, y.length);
  for (let i = 0; i < len; i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

function bearerOf(req: Request): string {
  const h = req.headers.get('Authorization') ?? '';
  return /^Bearer\s+/i.test(h) ? h.replace(/^Bearer\s+/i, '') : '';
}

export function isCronCaller(req: Request): boolean {
  const secret = Deno.env.get('CALENDAR_SYNC_SECRET') ?? '';
  if (secret) {
    for (const name of ['x-cron-secret', 'x-sync-secret']) {
      const v = req.headers.get(name);
      if (v && safeEqual(v, secret)) return true;
    }
  }
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  const bearer = bearerOf(req);
  return !!serviceKey && !!bearer && safeEqual(bearer, serviceKey);
}

export async function isAgencyUser(req: Request): Promise<boolean> {
  try {
    const authHeader = req.headers.get('Authorization') ?? '';
    const token = bearerOf(req);
    if (!token) return false;
    const client = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_ANON_KEY')!, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data, error } = await client.auth.getClaims(token);
    const sub = data?.claims?.sub;
    if (error || !sub) return false;
    const { data: isAgency, error: rpcError } = await client.rpc('is_agency_member', { _user_id: sub });
    if (rpcError) return false;
    return isAgency === true;
  } catch {
    return false;
  }
}

export function unauthorized(corsHeaders: Record<string, string>): Response {
  return new Response(JSON.stringify({ error: 'Unauthorized' }), {
    status: 401,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}
