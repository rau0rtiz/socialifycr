// Reglas puras de Conversiones Meta (sin APIs de Deno): normalización y cálculos.
// Las usan las funciones capi-* y las pruebas de la app.

export const normEmail = (e?: string | null) => (e ?? '').trim().toLowerCase() || null;

/** Teléfono a formato E.164 sin "+"; números de 8 dígitos se asumen de Costa Rica (506). */
export const normPhone = (p?: string | null) => {
  const d = (p ?? '').replace(/\D/g, '');
  if (!d) return null;
  if (d.length === 8) return `506${d}`;
  return d;
};

export const normName = (n?: string | null) =>
  (n ?? '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z\s-]/g, '') || null;

export const splitName = (full?: string | null) => {
  const parts = (normName(full) ?? '').split(/\s+/).filter(Boolean);
  return { fn: parts[0] ?? null, ln: parts.length > 1 ? parts[parts.length - 1] : null };
};

/** Valor estimado de una agenda: ticket × % de cierre, redondeado a 2 decimales. */
export const bookingValueFrom = (ticket: number, closeRatePct: number) =>
  Math.round((Number(ticket) || 0) * (Number(closeRatePct) || 0)) / 100;

export const bookingEventId = (inviteeUri: string) => `calendly:${inviteeUri}`;
export const saleEventId = (inviteeUri: string) => `sale:${inviteeUri}`;

/** ¿Este tipo de evento de Calendly dispara el flujo? Lista vacía = todos. */
export const eventTypeMatches = (selected: string[] | null | undefined, eventTypeUri?: string | null) =>
  !selected?.length || (!!eventTypeUri && selected.includes(eventTypeUri));

export const sha256 = async (v: string) => {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
};

export const buildUserData = async (p: { email?: string | null; phone?: string | null; name?: string | null; externalId?: string | null }) => {
  const ud: Record<string, string[]> = {};
  const em = normEmail(p.email); if (em) ud.em = [await sha256(em)];
  const ph = normPhone(p.phone); if (ph) ud.ph = [await sha256(ph)];
  const { fn, ln } = splitName(p.name);
  if (fn) ud.fn = [await sha256(fn)];
  if (ln) ud.ln = [await sha256(ln)];
  if (p.externalId) ud.external_id = [await sha256(p.externalId)];
  return ud;
};
