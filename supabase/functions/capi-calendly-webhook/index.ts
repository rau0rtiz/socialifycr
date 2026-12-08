// Recibe avisos del Calendly propio de un cliente (un webhook por flujo) y manda la agenda a Meta.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { bookingEventId } from '../_shared/capi-core.ts';
import { recordBooking } from '../_shared/capi-booking.ts';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

const verifySignature = async (header: string | null, rawBody: string, key: string) => {
  if (!header) return false;
  let t: string | null = null; const v1: string[] = [];
  for (const part of header.split(',')) {
    const i = part.indexOf('='); if (i < 0) continue;
    const k = part.slice(0, i).trim(); const v = part.slice(i + 1).trim();
    if (k === 't') t = v; if (k === 'v1') v1.push(v);
  }
  if (!t || !v1.length) return false;
  const ck = await crypto.subtle.importKey('raw', new TextEncoder().encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', ck, new TextEncoder().encode(`${t}.${rawBody}`));
  const hex = Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
  return v1.includes(hex);
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Método no permitido' }, 405);
  const flowId = new URL(req.url).searchParams.get('flow') ?? '';
  if (!/^[0-9a-f-]{36}$/i.test(flowId)) return json({ error: 'Flujo inválido' }, 400);

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  try {
    const raw = await req.text();
    const { data: sec } = await admin.from('capi_secrets').select('calendly_signing_key, calendly_token').eq('flow_id', flowId).maybeSingle();
    console.log('capi-calendly-webhook aviso', flowId);
    if (!sec?.calendly_signing_key) return json({ error: 'Webhook no configurado' }, 404);
    const sig = req.headers.get('Calendly-Webhook-Signature') ?? req.headers.get('Calendly-Signature');
    // Conexiones por OAuth: Calendly firma con la clave de la app de la agencia.
    const appKey = Deno.env.get('CALENDLY_OAUTH_WEBHOOK_SIGNING_KEY');
    const valid = (await verifySignature(sig, raw, sec.calendly_signing_key)) || (!!appKey && (await verifySignature(sig, raw, appKey)));
    if (!valid) { console.warn('capi-calendly-webhook firma inválida', flowId); return json({ error: 'Firma inválida' }, 401); }

    const body = JSON.parse(raw);
    const p = body?.payload ?? {};
    const inviteeUri: string | undefined = p?.uri;
    if (!inviteeUri) return json({ received: true, ignored: 'sin invitado' });

    const { data: flow } = await admin.from('capi_flows').select('*').eq('id', flowId).single();

    if (body?.event === 'invitee.canceled') {
      await admin.from('capi_events').update({ canceled: true }).eq('event_id', bookingEventId(inviteeUri));
      return json({ received: true, canceled: true });
    }
    if (body?.event !== 'invitee.created') return json({ received: true, ignored: body?.event ?? 'desconocido' });

    try {
      return json({ received: true, ...(await recordBooking(admin, flow, p, p?.scheduled_event, sec.calendly_token ?? null)) });
    } catch (err) {
      console.error('capi-calendly-webhook insert', err);
      return json({ error: String(err) }, 500);
    }
  } catch (err) {
    console.error('capi-calendly-webhook fatal', err);
    return json({ error: String(err) }, 500);
  }
});
