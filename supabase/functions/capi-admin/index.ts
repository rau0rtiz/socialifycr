// Acciones de agencia para Conversiones Meta: conectar Calendly del cliente, tokens, pruebas, reintentos y ventas.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import { economicQualification, eventTypeMatches, saleEventId } from '../_shared/capi-core.ts';
import { dispatchEvent } from '../_shared/meta-capi.ts';
import { authorizeAppUserOAuth, callAsAppUser, exchangeAppUserOAuthCode } from '../_shared/appUserConnector.ts';
import { decryptConnectionKey, encryptConnectionKey } from '../_shared/connectionKeyCrypto.ts';
import { testCodeError, testEventInput } from '../_shared/capi-test.ts';
import { recordBooking } from '../_shared/capi-booking.ts';
import { CAL, OAUTH, bookingDetails, cal, recentRoutingSubmissions } from '../_shared/capi-calendly.ts';

const GATEWAY = 'https://connector-gateway.lovable.dev';
const CALENDLY_SCOPES = ['users:read', 'event_types:read', 'scheduled_events:read', 'webhooks:read', 'webhooks:write', 'routing_forms:read'];
// Credenciales Calendly: token personal (texto plano heredado) u OAuth ('oauth:' + llave de conexión cifrada).

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

const Body = z.discriminatedUnion('action', [
  z.object({ action: z.literal('connect_calendly'), flow_id: z.string().uuid(), token: z.string().min(20).max(4000) }),
  z.object({ action: z.literal('oauth_start'), flow_id: z.string().uuid(), origin: z.string().url().max(300) }),
  z.object({ action: z.literal('oauth_complete'), flow_id: z.string().uuid(), code: z.string().min(4).max(4000) }),
  z.object({ action: z.literal('event_types'), flow_id: z.string().uuid() }),
  z.object({ action: z.literal('set_meta_token'), flow_id: z.string().uuid(), token: z.string().max(4000) }),
  z.object({ action: z.literal('send_test'), flow_id: z.string().uuid(), test_event_code: z.string().trim().max(100).optional(), event_name: z.string().max(50).optional(), value: z.number().min(0).max(10_000_000).optional(), currency: z.enum(['USD', 'CRC']).optional(), user_agent: z.string().max(500).optional(), source_url: z.string().url().max(500).optional() }),
  z.object({ action: z.literal('sync_calendly'), flow_id: z.string().uuid() }),
  z.object({ action: z.literal('recent_bookings'), flow_id: z.string().uuid() }),
  z.object({ action: z.literal('send_booking_test'), flow_id: z.string().uuid(), invitee_uri: z.string().url().max(500), event_uri: z.string().url().max(500), test_event_code: z.string().trim().max(100), user_agent: z.string().max(500).optional(), source_url: z.string().url().max(500).optional() }),
  z.object({ action: z.literal('retry'), event_id: z.string().uuid() }),
  z.object({ action: z.literal('delete_flow'), flow_id: z.string().uuid() }),
  z.object({ action: z.literal('create_flow'), client_id: z.string().uuid() }),
  z.object({ action: z.literal('mark_sold'), event_id: z.string().uuid(), value: z.number().min(0).max(10_000_000) }),
]);

const FIELDS = ['pixel_id', 'test_event_code', 'booking_event', 'ticket_value', 'close_rate', 'booking_value', 'sale_event', 'default_sale_value', 'currency', 'qualify_economic_capacity'] as const;

async function connectCalendly(admin: any, url: string, flowId: string, token: string): Promise<any> {
  const me = await cal(token, '/users/me');
  if (!me.ok) return { ok: false, error: 'Calendly no aceptó la conexión', details: me.data };
  const userUri = me.data?.resource?.uri; const orgUri = me.data?.resource?.current_organization;
  const hookUrl = `${url}/functions/v1/capi-calendly-webhook?flow=${flowId}`;
  // Se escucha toda la organización: las citas pueden tener otro anfitrión del equipo (p. ej. otro usuario de Karen).
  for (const scope of ['organization', 'user']) {
    const list = await cal(token, `/webhook_subscriptions?organization=${encodeURIComponent(orgUri)}${scope === 'user' ? `&user=${encodeURIComponent(userUri)}` : ''}&scope=${scope}&count=100`);
    for (const s of (list.data?.collection ?? [])) if (s?.callback_url === hookUrl && s?.uri) await cal(token, s.uri, { method: 'DELETE' });
  }
  const signingKey = crypto.randomUUID().replaceAll('-', '') + crypto.randomUUID().replaceAll('-', '');
  const subscribe = (scope: 'organization' | 'user') => cal(token, '/webhook_subscriptions', {
    method: 'POST',
    body: JSON.stringify({ url: hookUrl, events: ['invitee.created', 'invitee.canceled'], organization: orgUri, ...(scope === 'user' ? { user: userUri } : {}), scope, signing_key: signingKey }),
  });
  let created = await subscribe('organization');
  if (!created.ok) created = await subscribe('user');
  if (!created.ok) {
    const msg = created.status === 403 ? 'La cuenta de Calendly necesita un plan pago (Standard o superior) para avisos automáticos.' : 'Calendly rechazó la conexión';
    return { ok: false, error: msg, status: created.status, details: created.data };
  }
  await admin.from('capi_secrets').upsert({ flow_id: flowId, calendly_token: token, calendly_signing_key: signingKey, calendly_subscription_uri: created.data?.resource?.uri ?? null, updated_at: new Date().toISOString() });
  await admin.from('capi_flows').update({ calendly_connected: true, calendly_account_name: me.data?.resource?.name ?? me.data?.resource?.email ?? null }).eq('id', flowId);
  return { ok: true, account: me.data?.resource?.name ?? null };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  const url = Deno.env.get('SUPABASE_URL')!;
  const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  try {
    const jwt = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
    const { data: u } = await admin.auth.getUser(jwt);
    if (!u?.user) return json({ error: 'Sesión inválida' }, 401);
    const { data: member } = await admin.rpc('is_agency_member', { _user_id: u.user.id });
    if (!member) return json({ error: 'Sin permiso' }, 403);

    const parsed = Body.safeParse(await req.json());
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
    const b = parsed.data;

    if (b.action === 'delete_flow') {
      const { data: sec } = await admin.from('capi_secrets').select('calendly_token, calendly_subscription_uri, meta_token').eq('flow_id', b.flow_id).maybeSingle();
      const { data: fl } = await admin.from('capi_flows').select('*').eq('id', b.flow_id).maybeSingle();
      if (!fl) return json({ error: 'Flujo no encontrado' }, 404);
      const { data: prev } = await admin.from('capi_client_setups').select('*').eq('client_id', fl.client_id).maybeSingle();
      const setup: Record<string, unknown> = { client_id: fl.client_id, updated_at: new Date().toISOString() };
      for (const k of FIELDS) setup[k] = fl[k] ?? prev?.[k] ?? null;
      setup.calendly_token = sec?.calendly_token ?? prev?.calendly_token ?? null;
      setup.meta_token = sec?.meta_token ?? prev?.meta_token ?? null;
      await admin.from('capi_client_setups').upsert(setup);
      if (sec?.calendly_token && sec?.calendly_subscription_uri) {
        try { await cal(sec.calendly_token, sec.calendly_subscription_uri, { method: 'DELETE' }); } catch { /* best effort */ }
      }
      const { error } = await admin.from('capi_flows').delete().eq('id', b.flow_id);
      if (error) return json({ error: error.message }, 400);
      return json({ ok: true });
    }

    if (b.action === 'create_flow') {
      const { data: latest } = await admin.from('capi_flows').select('*').eq('client_id', b.client_id).order('created_at', { ascending: false }).limit(1).maybeSingle();
      const { data: setup } = await admin.from('capi_client_setups').select('*').eq('client_id', b.client_id).maybeSingle();
      const src: any = latest ?? setup ?? {};
      const row: Record<string, unknown> = { client_id: b.client_id };
      for (const k of FIELDS) if (src[k] !== null && src[k] !== undefined) row[k] = src[k];
      const { data: flow, error } = await admin.from('capi_flows').insert({ ticket_value: 0, default_sale_value: 0, ...row }).select('id').single();
      if (error) return json({ error: error.message }, 400);
      let calToken: string | null = setup?.calendly_token ?? null; let metaToken: string | null = setup?.meta_token ?? null;
      if (latest) {
        const { data: ls } = await admin.from('capi_secrets').select('calendly_token, meta_token').eq('flow_id', latest.id).maybeSingle();
        calToken = ls?.calendly_token ?? calToken; metaToken = ls?.meta_token ?? metaToken;
      }
      if (metaToken) {
        await admin.from('capi_secrets').upsert({ flow_id: flow.id, meta_token: metaToken, updated_at: new Date().toISOString() });
        await admin.from('capi_flows').update({ meta_token_custom: true }).eq('id', flow.id);
      }
      let calendly = false;
      if (calToken) calendly = !!(await connectCalendly(admin, url, flow.id, calToken)).ok;
      return json({ ok: true, flow_id: flow.id, prefilled: !!(latest || setup), calendly });
    }

    if (b.action === 'oauth_start') {
      const clientAPIKey = Deno.env.get('CALENDLY_APP_USER_CONNECTOR_CLIENT_API_KEY');
      if (!clientAPIKey) return json({ error: 'Falta la app de Calendly de la agencia' }, 500);
      const { data: fl } = await admin.from('capi_flows').select('client_id').eq('id', b.flow_id).maybeSingle();
      if (!fl) return json({ error: 'Flujo no encontrado' }, 404);
      const returnUrl = new URL(`/oauth/calendly/return?flow=${b.flow_id}`, b.origin).toString();
      // La cuenta conectada es la del cliente, así que la conexión se identifica por client_id.
      const { authorizationUrl } = await authorizeAppUserOAuth({
        gatewayBaseUrl: GATEWAY, connectorId: 'calendly', appUserId: fl.client_id, clientAPIKey, returnUrl,
        credentialsConfiguration: { scopes: CALENDLY_SCOPES },
      });
      return json({ authorizationUrl });
    }

    if (b.action === 'oauth_complete') {
      const { connectionAPIKey, connectorId } = await exchangeAppUserOAuthCode(GATEWAY, b.code);
      if (connectorId !== 'calendly') return json({ error: 'Conexión incorrecta' }, 400);
      const cred = OAUTH + (await encryptConnectionKey(connectionAPIKey));
      const r = await connectCalendly(admin, url, b.flow_id, cred);
      return r.ok ? json(r) : json({ error: r.error, status: r.status, details: r.details }, 400);
    }

    if (b.action === 'connect_calendly') {
      const r = await connectCalendly(admin, url, b.flow_id, b.token);
      return r.ok ? json(r) : json({ error: r.error, status: r.status, details: r.details }, 400);
    }

    if (b.action === 'event_types') {
      const { data: sec } = await admin.from('capi_secrets').select('calendly_token').eq('flow_id', b.flow_id).maybeSingle();
      if (!sec?.calendly_token) return json({ connected: false, items: [] });
      const me = await cal(sec.calendly_token, '/users/me');
      if (!me.ok) return json({ connected: false, items: [], error: 'Token de Calendly vencido o revocado' });
      const r = await cal(sec.calendly_token, `/event_types?user=${encodeURIComponent(me.data.resource.uri)}&count=100`);
      if (!r.ok) return json({ error: 'No se pudieron leer las citas de Calendly', status: r.status, details: r.data }, 400);
      // También las citas de otros anfitriones del equipo, si la cuenta puede verlas.
      const org = me.data.resource.current_organization;
      const ro = org ? await cal(sec.calendly_token, `/event_types?organization=${encodeURIComponent(org)}&count=100`) : null;
      const seen = new Set<string>();
      const all = [...(r.data?.collection ?? []), ...(ro?.ok ? ro.data?.collection ?? [] : [])].filter((e: any) => !seen.has(e.uri) && !!seen.add(e.uri));
      const items = all.map((e: any) => ({ uri: e.uri, name: e.name, active: e.active, duration: e.duration, scheduling_url: e.scheduling_url }));
      return json({ connected: true, items });
    }

    if (b.action === 'set_meta_token') {
      const tok = b.token.trim();
      await admin.from('capi_secrets').upsert({ flow_id: b.flow_id, meta_token: tok || null, updated_at: new Date().toISOString() });
      await admin.from('capi_flows').update({ meta_token_custom: !!tok }).eq('id', b.flow_id);
      return json({ ok: true });
    }

    if (b.action === 'send_test') {
      const { data: flow } = await admin.from('capi_flows').select('*').eq('id', b.flow_id).single();
      if (!flow) return json({ error: 'Flujo no encontrado' }, 404);
      const code = b.test_event_code ?? flow.test_event_code;
      const codeError = testCodeError(code);
      if (codeError) return json({ error: codeError }, 400);
      if (!flow.pixel_id) return json({ error: 'Falta el ID del píxel. Completalo en «Qué recibe Meta».' }, 400);
      let testInput;
      try { testInput = testEventInput(flow, b); } catch (err) { return json({ error: String(err) }, 400); }
      const { error: codeSaveError } = await admin.from('capi_flows').update({ test_event_code: code.trim() }).eq('id', flow.id);
      if (codeSaveError) return json({ error: codeSaveError.message }, 400);
      const { data: row, error } = await admin.from('capi_events').insert({
        flow_id: flow.id, client_id: flow.client_id, kind: 'booking', event_id: `test:${crypto.randomUUID()}`,
        ...testInput,
        invitee_name: 'Prueba Socialify', invitee_email: 'prueba@socialifycr.com', invitee_phone: '88888888', event_type_name: 'Evento de prueba',
      }).select('id').single();
      if (error) return json({ error: error.message }, 500);
      return json({ ...await dispatchEvent(admin, row.id, { actionSource: 'website', userAgent: b.user_agent ?? req.headers.get('user-agent') ?? undefined, sourceUrl: b.source_url }), event_row_id: row.id, event_name: testInput.event_name, value: testInput.value, currency: testInput.currency });
    }

    if (b.action === 'sync_calendly') {
      const { data: flow } = await admin.from('capi_flows').select('*').eq('id', b.flow_id).maybeSingle();
      if (!flow) return json({ error: 'Flujo no encontrado' }, 404);
      const { data: sec } = await admin.from('capi_secrets').select('calendly_token, calendly_subscription_uri').eq('flow_id', b.flow_id).maybeSingle();
      if (!sec?.calendly_token) return json({ error: 'Calendly no está conectado' }, 400);
      // 1) El aviso automático sigue activo en Calendly; si no, se vuelve a crear.
      let webhook = 'activo'; let webhookError: unknown = null;
      const sub = sec.calendly_subscription_uri ? await cal(sec.calendly_token, sec.calendly_subscription_uri) : null;
      if (!sub?.ok || sub.data?.resource?.state !== 'active' || sub.data?.resource?.scope !== 'organization') {
        const r = await connectCalendly(admin, url, b.flow_id, sec.calendly_token);
        webhook = r.ok ? 'recreado' : 'error'; if (!r.ok) webhookError = { error: r.error, details: r.details };
      }
      // 2) Trae las agendas de los últimos 3 días por si algún aviso no llegó.
      const me = await cal(sec.calendly_token, '/users/me');
      if (!me.ok) return json({ error: 'Calendly no aceptó la conexión', details: me.data }, 400);
      const since = new Date(Date.now() - 3 * 86400_000).toISOString();
      const q = `status=active&min_start_time=${encodeURIComponent(since)}&count=100&sort=start_time:desc`;
      const evs = await cal(sec.calendly_token, `/scheduled_events?user=${encodeURIComponent(me.data.resource.uri)}&${q}`);
      if (!evs.ok) return json({ error: 'No se pudieron leer las agendas de Calendly', details: evs.data }, 400);
      // Citas de equipo u otros anfitriones de la organización: se suman si la cuenta puede verlas.
      const org = me.data.resource.current_organization;
      const orgEvs = org ? await cal(sec.calendly_token, `/scheduled_events?organization=${encodeURIComponent(org)}&${q}`) : null;
      const seen = new Set<string>();
      evs.data.collection = [...(evs.data?.collection ?? []), ...(orgEvs?.ok ? orgEvs.data?.collection ?? [] : [])].filter((e: any) => !seen.has(e.uri) && !!seen.add(e.uri));
      let found = 0, recorded = 0, excluded = 0, review = 0;
      const sinceMs = Date.parse(since);
      const fresh = (evs.data?.collection ?? []).filter((ev: any) => Date.parse(ev.created_at ?? '') >= sinceMs);
      const other = fresh.filter((ev: any) => flow.calendly_event_types?.length && !flow.calendly_event_types.includes(ev.event_type)).map((ev: any) => ev.name);
      for (const ev of fresh) {
        if (flow.calendly_event_types?.length && !flow.calendly_event_types.includes(ev.event_type)) continue;
        const inv = await cal(sec.calendly_token, `${ev.uri}/invitees?count=100`);
        for (const i of (inv.data?.collection ?? [])) {
          if (i.status === 'canceled') continue;
          found++;
          const r = await recordBooking(admin, flow, i, ev, sec.calendly_token);
          if ((r as any).recorded) recorded++;
          if ((r as any).qualification === 'no_califica') excluded++;
          if ((r as any).qualification === 'revisar') review++;
        }
      }
      return json({ ok: true, webhook, webhook_error: webhookError, found, recorded, other_types: other, excluded, review });
    }

    // Lista agendas recientes para elegir cuál probar; no registra ni envía nada.
    if (b.action === 'recent_bookings' || b.action === 'send_booking_test') {
      const { data: flow } = await admin.from('capi_flows').select('*').eq('id', b.flow_id).maybeSingle();
      if (!flow) return json({ error: 'Flujo no encontrado' }, 404);
      const { data: sec } = await admin.from('capi_secrets').select('calendly_token').eq('flow_id', b.flow_id).maybeSingle();
      if (!sec?.calendly_token) return json({ error: 'Calendly no está conectado' }, 400);
      if (b.action === 'send_booking_test') {
        const codeErr = testCodeError(b.test_event_code);
        if (codeErr) return json({ ok: false, error: codeErr }, 400);
        if (!b.invitee_uri.startsWith(`${b.event_uri}/invitees/`) || !b.event_uri.startsWith(`${CAL}/scheduled_events/`)) return json({ error: 'Agenda inválida' }, 400);
        const [ev, inv] = await Promise.all([cal(sec.calendly_token, b.event_uri), cal(sec.calendly_token, b.invitee_uri)]);
        if (!ev.ok || !inv.ok) return json({ error: 'Calendly no devolvió esa agenda', details: ev.ok ? inv.data : ev.data }, 400);
        const scheduled = ev.data.resource, invitee = inv.data.resource;
        const details = await bookingDetails(sec.calendly_token, invitee);
        const qualification = flow.qualify_economic_capacity ? economicQualification(details.answers) : null;
        await admin.from('capi_flows').update({ test_event_code: b.test_event_code }).eq('id', flow.id);
        const { data: row, error } = await admin.from('capi_events').insert({
          flow_id: flow.id, client_id: flow.client_id, kind: 'booking',
          event_id: `calendly-test:${crypto.randomUUID()}`, event_name: flow.booking_event,
          value: flow.booking_value, currency: flow.currency, test: true,
          status: qualification?.status === 'no_califica' ? 'descartado' : qualification?.status === 'revisar' ? 'revisar' : 'pendiente',
          qualification_status: qualification?.status ?? null, qualification_answer: qualification?.answer ?? null,
          invitee_name: invitee?.name ?? null, invitee_email: invitee?.email ?? null, invitee_phone: details.phone, form_answers: details,
          event_type_name: scheduled?.name ?? null, scheduled_at: scheduled?.start_time ?? null,
        }).select('id').single();
        if (error) return json({ error: error.message }, 500);
        if (qualification?.status === 'no_califica') return json({ ok: false, skipped: 'no_califica', error: 'No se envió a Meta: la respuesta indica que no puede pagar.', details, qualification, event_row_id: row.id });
        if (qualification?.status === 'revisar') return json({ ok: false, skipped: 'revisar', error: 'No se envió a Meta: falta la respuesta de capacidad económica.', details, qualification, event_row_id: row.id });
        return json({ details, qualification, ...await dispatchEvent(admin, row.id, { actionSource: 'website', userAgent: b.user_agent ?? req.headers.get('user-agent') ?? undefined, sourceUrl: b.source_url }), event_row_id: row.id, event_name: flow.booking_event, value: flow.booking_value, currency: flow.currency });
      }
      const me = await cal(sec.calendly_token, '/users/me');
      if (!me.ok) return json({ error: 'Calendly no aceptó la conexión', details: me.data }, 400);
      const since = new Date(Date.now() - 7 * 86400_000).toISOString();
      const q = `status=active&min_start_time=${encodeURIComponent(since)}&count=50&sort=start_time:desc`;
      const org = me.data.resource.current_organization;
      const lists = await Promise.all([cal(sec.calendly_token, `/scheduled_events?user=${encodeURIComponent(me.data.resource.uri)}&${q}`), org ? cal(sec.calendly_token, `/scheduled_events?organization=${encodeURIComponent(org)}&${q}`) : null]);
      const subs = await recentRoutingSubmissions(sec.calendly_token, org);
      const seen = new Set<string>();
      const evs = lists.flatMap(l => l?.ok ? l.data?.collection ?? [] : []).filter((e: any) => !seen.has(e.uri) && !!seen.add(e.uri))
        .sort((a: any, z: any) => Date.parse(z.created_at) - Date.parse(a.created_at)).slice(0, 20);
      const items = (await Promise.all(evs.map(async (ev: any) => {
        const inv = await cal(sec.calendly_token, `${ev.uri}/invitees?count=10`);
        return Promise.all((inv.data?.collection ?? []).filter((i: any) => i.status !== 'canceled').map(async (i: any) => {
          const details = await bookingDetails(sec.calendly_token, i, subs);
          return {
            invitee_uri: i.uri, event_uri: ev.uri, name: i.name, email: i.email, event_type_name: ev.name,
            start_time: ev.start_time, created_at: i.created_at, included: eventTypeMatches(flow.calendly_event_types, ev.event_type),
            details, qualification: flow.qualify_economic_capacity ? economicQualification(details.answers) : null,
          };
        }));
      }))).flat();
      return json({ ok: true, items });
    }

    if (b.action === 'retry') return json(await dispatchEvent(admin, b.event_id));

    if (b.action === 'mark_sold') {
      const { data: bk } = await admin.from('capi_events').select('*').eq('id', b.event_id).single();
      if (!bk || bk.kind !== 'booking' || !bk.source_uri) return json({ error: 'Solo se marcan agendas reales' }, 400);
      const { data: flow } = await admin.from('capi_flows').select('*').eq('id', bk.flow_id).single();
      const { data: row, error } = await admin.from('capi_events').insert({
        flow_id: bk.flow_id, client_id: bk.client_id, kind: 'sale', event_id: saleEventId(bk.source_uri),
        event_name: flow.sale_event, value: b.value, currency: flow.currency, test: flow.test_mode,
        invitee_name: bk.invitee_name, invitee_email: bk.invitee_email, invitee_phone: bk.invitee_phone,
        event_type_name: bk.event_type_name, scheduled_at: bk.scheduled_at, source_uri: bk.source_uri,
      }).select('id').single();
      if (error) return json({ error: error.code === '23505' ? 'Esta agenda ya se marcó vendida' : error.message }, 400);
      await admin.from('capi_events').update({ sold: true }).eq('id', bk.id);
      return json(await dispatchEvent(admin, row.id));
    }
    return json({ error: 'Acción desconocida' }, 400);
  } catch (err) {
    console.error('capi-admin fatal', err);
    return json({ error: String(err) }, 500);
  }
});
