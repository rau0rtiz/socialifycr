// Recibe avisos del Calendly propio de un cliente (un webhook por flujo) y manda la agenda a Meta.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { bookingEventId, eventTypeMatches } from '../_shared/capi-core.ts';
import { dispatchEvent } from '../_shared/meta-capi.ts';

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

const phoneFrom = (p: any): string | null => {
  if (p?.text_reminder_number) return p.text_reminder_number;
  const qa = Array.isArray(p?.questions_and_answers) ? p.questions_and_answers : [];
  const hit = qa.find((q: any) => /tel|phone|whats|celular|m[oó]vil/i.test(q?.question ?? ''));
  return hit?.answer ?? null;
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Método no permitido' }, 405);
  const flowId = new URL(req.url).searchParams.get('flow') ?? '';
  if (!/^[0-9a-f-]{36}$/i.test(flowId)) return json({ error: 'Flujo inválido' }, 400);

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  try {
    const raw = await req.text();
    const { data: sec } = await admin.from('capi_secrets').select('calendly_signing_key').eq('flow_id', flowId).maybeSingle();
    if (!sec?.calendly_signing_key) return json({ error: 'Webhook no configurado' }, 404);
    const sig = req.headers.get('Calendly-Webhook-Signature') ?? req.headers.get('Calendly-Signature');
    // Conexiones por OAuth: Calendly firma con la clave de la app de la agencia.
    const appKey = Deno.env.get('CALENDLY_OAUTH_WEBHOOK_SIGNING_KEY');
    const valid = (await verifySignature(sig, raw, sec.calendly_signing_key)) || (!!appKey && (await verifySignature(sig, raw, appKey)));
    if (!valid) return json({ error: 'Firma inválida' }, 401);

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

    const evType: string | null = p?.scheduled_event?.event_type ?? null;
    if (!eventTypeMatches(flow.calendly_event_types, evType)) return json({ received: true, ignored: 'tipo de evento no incluido' });

    const { data: row, error } = await admin.from('capi_events').insert({
      flow_id: flow.id, client_id: flow.client_id, kind: 'booking',
      event_id: bookingEventId(inviteeUri), event_name: flow.booking_event,
      value: flow.booking_value, currency: flow.currency,
      test: flow.test_mode, status: flow.active ? 'pendiente' : 'pausado',
      invitee_name: p?.name ?? null, invitee_email: p?.email ?? null, invitee_phone: phoneFrom(p),
      event_type_name: p?.scheduled_event?.name ?? null, scheduled_at: p?.scheduled_event?.start_time ?? null,
      source_uri: inviteeUri,
    }).select('id').single();
    if (error) {
      if (error.code === '23505') return json({ received: true, ignored: 'duplicado' });
      console.error('capi-calendly-webhook insert', error);
      return json({ error: 'No se pudo registrar', details: error.message }, 500);
    }
    if (!flow.active) return json({ received: true, paused: true });
    const result = await dispatchEvent(admin, row.id);
    return json({ received: true, sent: result.ok });
  } catch (err) {
    console.error('capi-calendly-webhook fatal', err);
    return json({ error: String(err) }, 500);
  }
});
