// Reglas compartidas para pruebas aisladas; no modifican la configuración del flujo.
export function testCodeError(code?: string | null) {
  return /^TEST[A-Za-z0-9]+$/.test((code ?? '').trim()) ? null : 'Pegá el código de Meta que empieza con TEST.';
}

export function testEventInput(flow: { booking_event: string; booking_value: number; currency: string }, input: { event_name?: string; value?: number; currency?: string }) {
  const event_name = input.event_name ?? flow.booking_event;
  const value = input.value ?? Number(flow.booking_value);
  const currency = input.currency ?? flow.currency;
  if (!/^[A-Za-z][A-Za-z0-9_]{0,49}$/.test(event_name)) throw new Error('Usá un nombre de evento con letras, números o guion bajo.');
  if (!Number.isFinite(value) || value < 0 || value > 10_000_000) throw new Error('El valor debe estar entre 0 y 10.000.000.');
  if (!['USD', 'CRC'].includes(currency)) throw new Error('Elegí USD o CRC.');
  return { event_name, value, currency, test: true as const };
}