import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { CheckCircle2, ExternalLink, FlaskConical, Loader2, RefreshCw, Send, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { capiInvoke, type CapiFlow } from './capi-api';
import { testCodeError } from '../../../supabase/functions/_shared/capi-test';

const EVENTS = [
  { name: 'Schedule', label: 'Agenda · Schedule' },
  { name: 'Purchase', label: 'Compra · Purchase' },
  { name: 'Lead', label: 'Contacto · Lead' },
  { name: 'Contact', label: 'Consulta · Contact' },
  { name: 'CompleteRegistration', label: 'Registro · CompleteRegistration' },
  { name: 'custom', label: 'Otro evento' },
];

export function ConversionTest({ flow, onCodeSaved, onPrepareCalendly }: { flow: CapiFlow; onCodeSaved: (code: string) => void; onPrepareCalendly: () => Promise<boolean> }) {
  const qc = useQueryClient();
  const [step, setStep] = useState(0);
  const [code, setCode] = useState(flow.test_event_code ?? '');
  const [event, setEvent] = useState(EVENTS.some(e => e.name === flow.booking_event) ? flow.booking_event : 'custom');
  const [custom, setCustom] = useState(flow.booking_event);
  const [value, setValue] = useState(String(flow.booking_value));
  const [currency, setCurrency] = useState(flow.currency);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; error?: string; response?: { events_received?: number; fbtrace_id?: string; messages?: string[] }; event_row_id?: string } | null>(null);
  const [watchSince, setWatchSince] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [syncNote, setSyncNote] = useState<string | null>(null);
  // Revisa el aviso automático de Calendly y trae agendas recientes que no hayan llegado solas.
  const syncBooking = async () => {
    setSyncing(true); setSyncNote(null);
    try {
      const r = await capiInvoke({ action: 'sync_calendly', flow_id: flow.id });
      const qualificationNote = r.excluded ? ` ${r.excluded} no calificó y no se envió a Meta.` : r.review ? ` ${r.review} quedó para revisión y no se envió a Meta.` : '';
      setSyncNote((r.webhook === 'error' ? 'Calendly no dejó reactivar el aviso automático; revisá que la cuenta tenga plan pago.' : r.found ? `Calendly tiene ${r.found} agenda${r.found === 1 ? '' : 's'} reciente${r.found === 1 ? '' : 's'} de esta cita${r.recorded ? `; ${r.recorded} nueva${r.recorded === 1 ? '' : 's'} registrada${r.recorded === 1 ? '' : 's'}` : ''}.` : r.other_types?.length ? `Calendly tiene agendas nuevas, pero de otra cita (${[...new Set(r.other_types as string[])].join(', ')}) que no está incluida en este flujo.` : 'Calendly no muestra agendas nuevas de esta cita en los últimos 3 días.') + qualificationNote);
      qc.invalidateQueries({ queryKey: ['capi-events'] });
    } catch (err) { setSyncNote(err instanceof Error ? err.message : 'No se pudo revisar Calendly.'); }
    finally { setSyncing(false); booking.refetch(); }
  };
  // Agendas recientes de Calendly para elegir cuál mandar como prueba (sin tocar el flujo real).
  const [pickOpen, setPickOpen] = useState(false);
  const [pickBusy, setPickBusy] = useState<string | null>(null);
  const [pickResult, setPickResult] = useState<{ ok: boolean; error?: string; name?: string; messages?: string[] } | null>(null);
  const recent = useQuery({ queryKey: ['capi-recent-bookings', flow.id], enabled: pickOpen && flow.calendly_connected, staleTime: 30_000, queryFn: () => capiInvoke({ action: 'recent_bookings', flow_id: flow.id }) });
  const sendBooking = async (it: { invitee_uri: string; event_uri: string; name: string }) => {
    setPickBusy(it.invitee_uri); setPickResult(null);
    try {
      const r = await capiInvoke({ action: 'send_booking_test', flow_id: flow.id, invitee_uri: it.invitee_uri, event_uri: it.event_uri, test_event_code: code.trim(), user_agent: navigator.userAgent, source_url: window.location.origin });
      setPickResult({ ok: !!r.ok, error: r.error, name: it.name, messages: r.response?.messages });
      qc.invalidateQueries({ queryKey: ['capi-events'] });
    } catch (err) { setPickResult({ ok: false, error: err instanceof Error ? err.message : 'No se pudo enviar.', name: it.name }); }
    finally { setPickBusy(null); }
  };
  const eventName = event === 'custom' ? custom : event;
  const valid = !testCodeError(code) && !!flow.pixel_id && /^[A-Za-z][A-Za-z0-9_]{0,49}$/.test(eventName) && value.trim() !== '' && Number.isFinite(Number(value)) && Number(value) >= 0 && Number(value) <= 10_000_000;
  const types = useQuery({ queryKey: ['capi-test-links', flow.id], enabled: !!watchSince && flow.calendly_connected, queryFn: () => capiInvoke({ action: 'event_types', flow_id: flow.id }) });
  const booking = useQuery({
    queryKey: ['capi-test-booking', flow.id, watchSince], enabled: !!watchSince, refetchInterval: watchSince ? 10_000 : false,
    queryFn: async () => {
      if (!watchSince) return null;
      const { data, error } = await supabase.from('capi_events').select('*').eq('client_id', flow.client_id).eq('flow_id', flow.id).not('source_uri', 'is', null).gte('created_at', watchSince).order('created_at', { ascending: false }).limit(1).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  const send = async () => {
    setBusy(true); setResult(null);
    try {
      const r = await capiInvoke({ action: 'send_test', flow_id: flow.id, test_event_code: code.trim(), event_name: eventName, value: Number(value), currency, user_agent: navigator.userAgent, source_url: window.location.origin });
      setResult(r); onCodeSaved(code.trim());
      qc.invalidateQueries({ queryKey: ['capi-events'] }); qc.invalidateQueries({ queryKey: ['capi-flows'] });
    } catch (err) { setResult({ ok: false, error: err instanceof Error ? err.message : 'No se pudo enviar la prueba.' }); }
    finally { setBusy(false); }
  };
  const prepare = async () => {
    setBusy(true);
    try { if (await onPrepareCalendly()) setWatchSince(new Date().toISOString()); }
    finally { setBusy(false); }
  };

  return <div className="space-y-5">
    <div className="flex items-center gap-2 text-sm text-primary"><ShieldCheck className="h-5 w-5 shrink-0" /><span>Solo pruebas · no genera conversiones reales</span></div>
    <div className="flex items-center gap-2 text-xs text-muted-foreground" aria-label="Etapas de prueba">
      {['Destino', 'Evento', 'Enviar'].map((label, i) => <span key={label} className={`flex flex-1 items-center gap-2 border-b-2 pb-2 ${step === i ? 'border-primary text-primary' : 'border-border'}`}><span>{i + 1}</span>{label}</span>)}
    </div>
    {step === 0 && <div className="space-y-4">
      <div><h3 className="font-semibold">¿Dónde verá Meta la prueba?</h3><p className="mt-1 break-all text-sm text-muted-foreground">Píxel: {flow.pixel_id || 'Falta completar en «Qué recibe Meta»'}</p></div>
      <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground"><li>Abrí el Administrador de eventos de Meta.</li><li>Elegí este píxel y entrá a <strong className="text-foreground">Probar eventos</strong>.</li><li>Dejá el canal en <strong className="text-foreground">Website</strong>, copiá el código que empieza con TEST y pegalo aquí.</li></ol>
      <Button variant="outline" asChild><a href="https://business.facebook.com/events_manager2/" target="_blank" rel="noopener noreferrer"><ExternalLink className="mr-2 h-4 w-4" />Abrir Meta</a></Button>
      <div className="space-y-2"><Label htmlFor="capi-test-code">Código de prueba de Meta</Label><Input id="capi-test-code" value={code} placeholder="TEST12345" onChange={e => setCode(e.target.value.trim())} autoComplete="off" />{code && testCodeError(code) && <p className="text-sm text-destructive">{testCodeError(code)}</p>}</div>
      <Button className="w-full" disabled={!!testCodeError(code) || !flow.pixel_id} onClick={() => setStep(1)}>Elegir evento</Button>
    </div>}
    {step === 1 && <div className="space-y-4">
      <h3 className="font-semibold">¿Qué querés probar?</h3>
      <div className="space-y-2"><Label>Evento de prueba</Label><Select value={event} onValueChange={setEvent}><SelectTrigger aria-label="Evento de prueba"><SelectValue /></SelectTrigger><SelectContent>{EVENTS.map(e => <SelectItem key={e.name} value={e.name}>{e.label}</SelectItem>)}</SelectContent></Select></div>
      {event === 'custom' && <div className="space-y-2"><Label htmlFor="capi-custom-event">Nombre del evento</Label><Input id="capi-custom-event" value={custom} onChange={e => setCustom(e.target.value)} placeholder="VentaCerrada" /></div>}
      <div className="grid grid-cols-2 gap-3"><div className="space-y-2"><Label htmlFor="capi-test-value">Valor de prueba</Label><Input id="capi-test-value" type="number" min="0" max="10000000" step="0.01" value={value} onChange={e => setValue(e.target.value)} /></div><div className="space-y-2"><Label>Moneda de prueba</Label><Select value={currency} onValueChange={setCurrency}><SelectTrigger aria-label="Moneda de prueba"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="USD">USD</SelectItem><SelectItem value="CRC">CRC</SelectItem></SelectContent></Select></div></div>
      <p className="text-xs text-muted-foreground">Se envía un contacto ficticio. El evento y el valor de tus agendas no cambian.</p>
      <div className="flex justify-between"><Button variant="ghost" onClick={() => setStep(0)}>Atrás</Button><Button disabled={!valid} onClick={() => { setResult(null); setStep(2); }}>Revisar prueba</Button></div>
    </div>}
    {step === 2 && <div className="space-y-4">
      <h3 className="font-semibold">Todo listo para enviar</h3>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm"><dt className="text-muted-foreground">Evento</dt><dd className="break-all font-medium">{eventName}</dd><dt className="text-muted-foreground">Valor</dt><dd>{currency} {Number(value).toLocaleString('es-CR')}</dd><dt className="text-muted-foreground">Destino</dt><dd className="break-all">{flow.pixel_id}</dd><dt className="text-muted-foreground">Código</dt><dd className="break-all">{code}</dd></dl>
      <Button className="w-full" disabled={busy || !valid} onClick={send}>{busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}{busy ? 'Esperando respuesta de Meta…' : result?.ok ? 'Enviar otra prueba igual' : 'Enviar prueba a Meta'}</Button>
      {result && <div role="status" className={`space-y-2 border-l-2 pl-3 text-sm ${result.ok ? 'border-primary' : 'border-destructive'}`}>
        <p className="flex items-center gap-2 font-semibold">{result.ok && <CheckCircle2 className="h-4 w-4 text-primary" />}{result.ok ? 'Meta recibió la prueba' : 'La prueba no fue aceptada'}</p>
        {result.ok ? <><p>{result.response?.events_received ?? 0} evento recibido. Buscá <strong>{eventName}</strong> en «Probar eventos» del píxel {flow.pixel_id}, con el canal <strong>Website</strong> (el que Meta trae por defecto).</p>{(result.response?.messages?.length ?? 0) > 0 && <p className="break-words rounded border border-amber-500/40 bg-amber-500/10 p-2 text-xs">Aviso de Meta: {result.response?.messages?.join(' ')}</p>}<p className="text-xs text-muted-foreground">Esto confirma Socialify → Meta; todavía no confirma Calendly → Socialify.</p></> : <><p className="break-words text-destructive">{result.error}</p><p className="text-muted-foreground">Revisá el píxel, el código y el permiso del token en «Qué recibe Meta».</p></>}
        <details className="text-xs text-muted-foreground"><summary className="cursor-pointer">Respuesta de Meta</summary><pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap break-all">{JSON.stringify(result.response ?? { error: result.error }, null, 2)}</pre></details>
      </div>}
      <Button variant="ghost" disabled={busy} onClick={() => { setResult(null); setStep(1); }}>Cambiar evento o valor</Button>
    </div>}
    <details className="border-t border-border pt-4" onToggle={e => setPickOpen((e.target as HTMLDetailsElement).open)}><summary className="cursor-pointer text-sm font-semibold">Probar con una agenda que ya existe</summary>
      <div className="space-y-3 pt-3 text-sm">
        <p className="text-muted-foreground">Elegí una agenda de los últimos 7 días. Se manda solo esa, como <strong className="text-foreground">prueba</strong> con el código {code || 'TEST…'}, con el evento {flow.booking_event} y valor {flow.currency} {Number(flow.booking_value).toLocaleString('es-CR')}. Si el filtro económico está activo, solo se habilitan las calificadas. No cuenta como conversión real ni se le avisa a nadie.</p>
        {!flow.calendly_connected && <p className="text-destructive">Primero conectá Calendly.</p>}
        {testCodeError(code) && <p className="text-destructive">Pegá arriba el código TEST de Meta.</p>}
        {recent.isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
        {recent.error && <p className="text-destructive">No se pudieron leer las agendas de Calendly.</p>}
        {recent.data && !(recent.data.items ?? []).length && <p className="text-muted-foreground">No hay agendas en los últimos 7 días.</p>}
        <ul className="space-y-2">{(recent.data?.items ?? []).map((it: { invitee_uri: string; event_uri: string; name: string; email: string; event_type_name: string; start_time: string; included: boolean; details?: BookingDetails; qualification?: EconomicQualification }) =>
          <li key={it.invitee_uri} className="flex flex-wrap items-center gap-2 rounded-lg border border-border p-3">
            <div className="min-w-0 flex-1"><p className="truncate font-medium">{it.name}</p><p className="truncate text-xs text-muted-foreground">{it.email} · {it.event_type_name}{!it.included && ' · no incluida en el flujo'}</p><p className="text-xs text-muted-foreground">{new Date(it.start_time).toLocaleString('es-CR', { timeZone: 'America/Costa_Rica', dateStyle: 'medium', timeStyle: 'short' })}</p></div>
            {it.qualification && <span className={`rounded-full px-2 py-1 text-xs ${it.qualification.status === 'calificado' ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground'}`}>{it.qualification.status === 'calificado' ? 'Calificada' : it.qualification.status === 'no_califica' ? 'No califica' : 'Revisar'}</span>}
            <Button size="sm" disabled={!!pickBusy || !!testCodeError(code) || (it.qualification ? it.qualification.status !== 'calificado' : false)} onClick={() => sendBooking(it)}>{pickBusy === it.invitee_uri ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}{it.qualification && it.qualification.status !== 'calificado' ? 'No se envía' : 'Usar como prueba'}</Button>
            <BookingData name={it.name} email={it.email} details={it.details} qualification={it.qualification} />
          </li>)}</ul>
        {recent.data && <Button variant="ghost" size="sm" onClick={() => recent.refetch()} disabled={recent.isFetching}><RefreshCw className={`mr-2 h-4 w-4 ${recent.isFetching ? 'animate-spin' : ''}`} />Actualizar lista</Button>}
        {pickResult && <div role="status" className={`border-l-2 pl-3 ${pickResult.ok ? 'border-primary' : 'border-destructive'}`}><p className="font-semibold">{pickResult.ok ? `Meta recibió la prueba de ${pickResult.name}` : 'La prueba no fue aceptada'}</p>{pickResult.ok ? <p className="text-xs text-muted-foreground">Buscala en «Probar eventos» con el canal Website.</p> : <p className="text-destructive">{pickResult.error}</p>}{(pickResult.messages?.length ?? 0) > 0 && <p className="mt-1 break-words rounded border border-amber-500/40 bg-amber-500/10 p-2 text-xs">Aviso de Meta: {pickResult.messages?.join(' ')}</p>}</div>}
      </div>
    </details>
    <details className="border-t border-border pt-4"><summary className="cursor-pointer text-sm font-semibold">Probar también una agenda de Calendly</summary>
      <div className="space-y-3 pt-3 text-sm">
        <p className="text-muted-foreground">Una prueba manual no viene de Calendly. Para comprobar el recorrido completo, activá solo el modo prueba y creá una cita nueva.</p>
        {!watchSince && <Button variant="outline" disabled={busy || !flow.calendly_connected || !flow.pixel_id || !!testCodeError(flow.test_event_code)} onClick={prepare}><FlaskConical className="mr-2 h-4 w-4" />Activar recepción en modo prueba</Button>}
        {!watchSince && <p className="text-xs text-muted-foreground">Primero enviá una prueba a Meta. Esta acción guarda el flujo activo con modo prueba encendido.</p>}
        {watchSince && <>
          <p>Agendá con tus propios datos en una cita incluida en el flujo:</p>
          {types.isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
          {(types.data?.items ?? []).filter((t: { uri: string; active: boolean }) => t.active && (!flow.calendly_event_types.length || flow.calendly_event_types.includes(t.uri))).map((t: { uri: string; name: string; scheduling_url?: string }, i: number) => t.scheduling_url && <Button key={t.uri} variant="outline" className="w-full justify-start whitespace-normal text-left" asChild><a href={t.scheduling_url} target="_blank" rel="noopener noreferrer"><ExternalLink className="mr-2 h-4 w-4 shrink-0" />{t.name} · opción {i + 1}</a></Button>)}
          {types.error && <p className="text-destructive">No se pudieron leer los enlaces de Calendly.</p>}
          <Button variant="outline" onClick={syncBooking} disabled={syncing || booking.isFetching}><RefreshCw className={`mr-2 h-4 w-4 ${syncing || booking.isFetching ? 'animate-spin' : ''}`} />Comprobar agenda</Button>
          {syncNote && <p className="text-xs">{syncNote}</p>}
          <p role="status">{booking.error ? 'No se pudo comprobar la actividad. Intentá de nuevo.' : booking.data ? booking.data.status === 'prueba' ? 'Agenda recibida desde Calendly y aceptada por Meta en modo prueba.' : `Calendly entregó la agenda: ${booking.data.status}${booking.data.error ? ` · ${booking.data.error}` : ''}` : 'Esperando una agenda nueva de Calendly…'}</p>
          <p className="text-xs text-muted-foreground">Si no aparece, revisá que sea una cita nueva de un tipo seleccionado y que Calendly permita avisos automáticos.</p>
        </>}
      </div>
    </details>
  </div>;
}
type BookingDetails = { phone: string | null; answers: { question: string; answer: string; source: 'formulario' | 'cita' }[]; routing: 'leido' | 'sin_formulario' | 'error'; routing_error?: string; tracking?: Record<string, string> };
type EconomicQualification = { status: 'calificado' | 'no_califica' | 'revisar'; question: string | null; answer: string | null };

/** Qué datos de la persona salen hacia Meta y qué respondió en el formulario de Calendly. */
export function BookingData({ name, email, details, qualification }: { name?: string | null; email?: string | null; details?: BookingDetails | null; qualification?: EconomicQualification | null }) {
  if (!details) return null;
  const parts = (name ?? '').trim().split(/\s+/).filter(Boolean);
  const sent = [
    { label: 'Nombre', ok: parts.length > 0 }, { label: 'Apellido', ok: parts.length > 1 },
    { label: 'Correo', ok: !!email }, { label: 'Teléfono', ok: !!details.phone },
  ];
  const groups = (['formulario', 'cita'] as const).map(src => ({ src, items: details.answers.filter(a => a.source === src) })).filter(g => g.items.length);
  return <details className="w-full text-xs">
    <summary className="cursor-pointer text-primary">Ver datos que se capturaron</summary>
    <div className="mt-2 space-y-3">
      {qualification && <div className="rounded-lg border border-border p-2"><p className="font-semibold text-foreground">{qualification.status === 'calificado' ? 'Agenda calificada: sí se envía Schedule' : qualification.status === 'no_califica' ? 'No califica: no se envía a Meta' : 'Revisar: falta la respuesta económica; no se envía a Meta'}</p>{qualification.answer && <p className="mt-1 text-muted-foreground">Capacidad económica: {qualification.answer}</p>}</div>}
      <div><p className="mb-1 font-semibold text-foreground">Se envía a Meta para reconocer a la persona</p>
        <div className="flex flex-wrap gap-1.5">{sent.map(f => <span key={f.label} className={`rounded-full border px-2 py-0.5 ${f.ok ? 'border-primary/50 text-primary' : 'border-border text-muted-foreground line-through'}`}>{f.ok ? '✓' : '✕'} {f.label}</span>)}</div>
        {!details.phone && <p className="mt-1 text-muted-foreground">Sin teléfono: conviene pedirlo como pregunta obligatoria en Calendly.</p>}
      </div>
      {details.routing === 'error' && <p className="text-destructive">No se pudo leer el formulario de enrutamiento. {details.routing_error}</p>}
      {details.routing === 'sin_formulario' && <p className="text-muted-foreground">Esta agenda no pasó por un formulario de enrutamiento.</p>}
      {groups.map(g => <div key={g.src}><p className="mb-1 font-semibold text-foreground">{g.src === 'formulario' ? 'Formulario de enrutamiento' : 'Preguntas de la cita'}</p>
        <dl className="space-y-1">{g.items.map((a, i) => <div key={i}><dt className="text-muted-foreground">{a.question}</dt><dd className="break-words text-foreground">{a.answer}</dd></div>)}</dl></div>)}
      {details.tracking && <p className="break-words text-muted-foreground">Origen: {Object.entries(details.tracking).map(([k, v]) => `${k}: ${v}`).join(' · ')}</p>}
      <p className="text-muted-foreground">Las respuestas del formulario quedan guardadas en Socialify para usarlas después; hoy Meta solo recibe los datos de arriba.</p>
    </div>
  </details>;
}
