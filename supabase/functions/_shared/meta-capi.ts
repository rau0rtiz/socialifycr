// Envío de eventos a la API de Conversiones de Meta y registro en capi_events.
import { buildUserData } from './capi-core.ts';
import { testCodeError } from './capi-test.ts';

const GRAPH = 'https://graph.facebook.com/v21.0';

export const metaTokenFor = async (admin: any, flowId: string) => {
  const { data: sec } = await admin.from('capi_secrets').select('meta_token').eq('flow_id', flowId).maybeSingle();
  if (sec?.meta_token) return sec.meta_token as string;
  const { data: conn } = await admin.from('agency_meta_connection').select('access_token').limit(1).maybeSingle();
  return (conn?.access_token as string) ?? null;
};

/** Envía el evento guardado en capi_events (por id) y actualiza su estado. */
export type DispatchOptions = { actionSource?: 'website' | 'system_generated'; userAgent?: string; sourceUrl?: string };
export const dispatchEvent = async (admin: any, eventRowId: string, opts: DispatchOptions = {}) => {
  const { data: ev } = await admin.from('capi_events').select('*').eq('id', eventRowId).single();
  const { data: flow } = await admin.from('capi_flows').select('*').eq('id', ev.flow_id).single();
  const fail = async (msg: string, resp: unknown = null) => {
    await admin.from('capi_events').update({ status: 'error', error: msg, meta_response: resp }).eq('id', ev.id);
    return { ok: false, error: msg, response: resp };
  };
  if (!flow?.pixel_id) return fail('Falta el píxel de Meta en el flujo');
  if (ev.test && testCodeError(flow.test_event_code)) return fail('Falta un código de prueba válido de Meta. No se envió ningún evento real.');
  const token = await metaTokenFor(admin, flow.id);
  if (!token) return fail('No hay token de Meta disponible');

  const payload: Record<string, unknown> = {
    data: [{
      event_name: ev.event_name,
      event_time: Math.floor(new Date(ev.created_at).getTime() / 1000),
      event_id: ev.event_id,
      action_source: opts.actionSource ?? 'system_generated',
      ...(opts.actionSource === 'website' && opts.sourceUrl ? { event_source_url: opts.sourceUrl } : {}),
      user_data: {
        ...await buildUserData({ email: ev.invitee_email, phone: ev.invitee_phone, name: ev.invitee_name, externalId: ev.invitee_email }),
        ...(opts.actionSource === 'website' && opts.userAgent ? { client_user_agent: opts.userAgent } : {}),
      },
      custom_data: { value: Number(ev.value) || 0, currency: ev.currency, content_name: ev.event_type_name ?? undefined },
    }],
  };
  if (ev.test && flow.test_event_code) payload.test_event_code = flow.test_event_code;

  const res = await fetch(`${GRAPH}/${encodeURIComponent(flow.pixel_id)}/events?access_token=${encodeURIComponent(token)}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
  });
  const text = await res.text();
  let body: any = text; try { body = JSON.parse(text); } catch { /* texto */ }
  if (!res.ok || !(body?.events_received > 0)) {
    console.error(`meta-capi [${res.status}]: ${text}`);
    return fail(body?.error?.message ?? `Meta respondió ${res.status}`, body);
  }
  await admin.from('capi_events').update({ status: ev.test ? 'prueba' : 'enviado', error: null, meta_response: body, sent_at: new Date().toISOString() }).eq('id', ev.id);
  return { ok: true, response: body };
};
