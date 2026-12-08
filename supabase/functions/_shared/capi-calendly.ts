// Llamadas a Calendly con la credencial de un flujo CAPI y lectura de los datos de quien agenda.
import { callAsAppUser } from './appUserConnector.ts';
import { decryptConnectionKey } from './connectionKeyCrypto.ts';

export const CAL = 'https://api.calendly.com';
const GATEWAY = 'https://connector-gateway.lovable.dev';
// Credenciales: token personal (texto plano heredado) u OAuth ('oauth:' + llave de conexión cifrada).
export const OAUTH = 'oauth:';

export const cal = async (cred: string, path: string, init?: RequestInit) => {
  let res: Response;
  if (cred.startsWith(OAUTH)) {
    const key = await decryptConnectionKey(cred.slice(OAUTH.length));
    const p = path.startsWith(CAL) ? path.slice(CAL.length) : path;
    const headers = new Headers(init?.headers); headers.set('Content-Type', 'application/json');
    res = await callAsAppUser({ gatewayBaseUrl: GATEWAY, connectionAPIKey: key, connectorId: 'calendly', path: p, init: { ...init, headers } });
  } else {
    res = await fetch(path.startsWith('http') ? path : `${CAL}${path}`, {
      ...init, headers: { Authorization: `Bearer ${cred}`, 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    });
  }
  const text = await res.text(); let data: any = null; try { data = JSON.parse(text); } catch { data = text; }
  return { ok: res.ok, status: res.status, data };
};

export type FormAnswer = { question: string; answer: string; source: 'formulario' | 'cita' };
export type BookingDetails = {
  phone: string | null;
  answers: FormAnswer[];
  routing: 'leido' | 'sin_formulario' | 'error';
  routing_error?: string;
  tracking?: Record<string, string>;
};

const PHONE_Q = /tel|phone|whats|celular|m[oó]vil|n[uú]mero/i;
const qa = (list: any, source: FormAnswer['source']): FormAnswer[] =>
  (Array.isArray(list) ? list : [])
    .map((x: any) => ({ question: String(x?.question ?? '').trim(), answer: String(x?.answer ?? '').trim(), source }))
    .filter((x) => x.question && x.answer);

/** Envíos recientes de los formularios de enrutamiento de la organización (para emparejar por persona o correo). */
export async function recentRoutingSubmissions(cred: string, orgUri: string | null | undefined): Promise<{ items: any[]; error?: string }> {
  if (!orgUri) return { items: [] };
  const forms = await cal(cred, `/routing_forms?organization=${encodeURIComponent(orgUri)}&count=100`);
  if (!forms.ok) return { items: [], error: forms.status === 403 ? 'Calendly no dio permiso para leer formularios. Agregá «routing_forms:read» en la app de Calendly y volvé a conectar Calendly.' : `Calendly respondió ${forms.status} al leer los formularios` };
  const lists = await Promise.all((forms.data?.collection ?? []).map((f: any) =>
    cal(cred, `/routing_form_submissions?form=${encodeURIComponent(f.uri)}&count=100&sort=created_at:desc`)));
  return { items: lists.flatMap((l) => l.ok ? l.data?.collection ?? [] : []) };
}

const findSubmission = (subs: any[], invitee: any) => {
  const email = String(invitee?.email ?? '').toLowerCase();
  return subs.find((s) => s?.submitter && s.submitter === invitee?.uri)
    ?? (email ? subs.find((s) => (s?.questions_and_answers ?? []).some((q: any) => String(q?.answer ?? '').trim().toLowerCase() === email)) : undefined);
};

/** Junta respuestas de la cita y del formulario de enrutamiento (si lo hubo) y saca el teléfono. */
export async function bookingDetails(cred: string | null, invitee: any, subs?: { items: any[]; error?: string }): Promise<BookingDetails> {
  const answers = qa(invitee?.questions_and_answers, 'cita');
  let routing: BookingDetails['routing'] = 'sin_formulario'; let routing_error: string | undefined;
  const sub = invitee?.routing_form_submission;
  if (sub && cred) {
    try {
      const r = await cal(cred, String(sub));
      if (r.ok) { answers.unshift(...qa(r.data?.resource?.questions_and_answers, 'formulario')); routing = 'leido'; }
      else { routing = 'error'; routing_error = `Calendly respondió ${r.status}: ${typeof r.data === 'string' ? r.data : r.data?.message ?? r.data?.title ?? ''}`.slice(0, 300); }
    } catch (e) { routing = 'error'; routing_error = String(e).slice(0, 300); }
  } else if (sub) { routing = 'error'; routing_error = 'Calendly no está conectado'; }
  if (routing !== 'leido') {
    const list = subs ?? (cred && invitee?.uri ? await recentRoutingSubmissions(cred, await orgOf(cred, invitee)) : { items: [] });
    const hit = findSubmission(list.items, invitee);
    if (hit) { answers.unshift(...qa(hit.questions_and_answers, 'formulario')); routing = 'leido'; routing_error = undefined; }
    else if (list.error && routing === 'sin_formulario') { routing = 'error'; routing_error = list.error; }
  }
  const tracking = Object.fromEntries(Object.entries(invitee?.tracking ?? {}).filter(([, v]) => typeof v === 'string' && v)) as Record<string, string>;
  const phone = invitee?.text_reminder_number || answers.find((a) => PHONE_Q.test(a.question))?.answer || null;
  return { phone, answers, routing, ...(routing_error ? { routing_error } : {}), ...(Object.keys(tracking).length ? { tracking } : {}) };
}

const orgCache = new Map<string, string | null>();
async function orgOf(cred: string, _invitee: any) {
  if (orgCache.has(cred)) return orgCache.get(cred)!;
  const me = await cal(cred, '/users/me');
  const org = me.ok ? me.data?.resource?.current_organization ?? null : null;
  orgCache.set(cred, org); return org;
}
