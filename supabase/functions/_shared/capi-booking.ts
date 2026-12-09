// Registra una agenda de Calendly como evento CAPI (lo usan el webhook y la sincronización manual).
import { bookingEventId, economicQualification, eventTypeMatches } from './capi-core.ts';
import { dispatchEvent } from './meta-capi.ts';
import { bookingDetails } from './capi-calendly.ts';

export const phoneFrom = (p: any): string | null => {
  if (p?.text_reminder_number) return p.text_reminder_number;
  const qa = Array.isArray(p?.questions_and_answers) ? p.questions_and_answers : [];
  const hit = qa.find((q: any) => /tel|phone|whats|celular|m[oó]vil/i.test(q?.question ?? ''));
  return hit?.answer ?? null;
};

/** invitee = payload de invitado de Calendly; scheduled = evento agendado (con event_type, name, start_time). */
export async function recordBooking(admin: any, flow: any, invitee: any, scheduled: any, cred: string | null = null) {
  const inviteeUri: string | undefined = invitee?.uri;
  if (!inviteeUri) return { ignored: 'sin invitado' };
  if (!eventTypeMatches(flow.calendly_event_types, scheduled?.event_type ?? null)) return { ignored: 'tipo de evento no incluido' };
  const details = await bookingDetails(cred, invitee);
  const qualification = flow.qualify_economic_capacity ? economicQualification(details.answers) : null;
  const status = qualification?.status === 'no_califica' ? 'descartado'
    : qualification?.status === 'revisar' ? 'revisar'
      : flow.active ? 'pendiente' : 'pausado';
  const { data: row, error } = await admin.from('capi_events').insert({
    flow_id: flow.id, client_id: flow.client_id, kind: 'booking',
    event_id: bookingEventId(inviteeUri), event_name: flow.booking_event,
    value: flow.booking_value, currency: flow.currency,
    test: flow.test_mode, status,
    qualification_status: qualification?.status ?? null,
    qualification_answer: qualification?.answer ?? null,
    invitee_name: invitee?.name ?? null, invitee_email: invitee?.email ?? null, invitee_phone: details.phone ?? phoneFrom(invitee), form_answers: details,
    event_type_name: scheduled?.name ?? null, scheduled_at: scheduled?.start_time ?? null,
    source_uri: inviteeUri,
  }).select('id').single();
  if (error) {
    if (error.code === '23505') return { ignored: 'duplicado' };
    throw new Error(`No se pudo registrar: ${error.message}`);
  }
  if (qualification?.status === 'no_califica') return { recorded: true, sent: false, qualification: 'no_califica' };
  if (qualification?.status === 'revisar') return { recorded: true, sent: false, qualification: 'revisar' };
  if (!flow.active) return { recorded: true, paused: true };
  const result = await dispatchEvent(admin, row.id);
  return { recorded: true, sent: result.ok };
}
