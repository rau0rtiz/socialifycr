import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, CalendarCheck, FlaskConical, Loader2, Plus, RefreshCw, Target, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { FlowWizard } from '@/components/capi/FlowWizard';
import { capiInvoke, type CapiEvent, type CapiFlow } from '@/components/capi/capi-api';

const weekAgo = () => new Date(Date.now() - 7 * 864e5).toISOString();
const crDate = (iso?: string | null) => iso ? new Date(iso).toLocaleString('es-CR', { timeZone: 'America/Costa_Rica', dateStyle: 'medium', timeStyle: 'short' }) : '—';
const STATUS: Record<string, string> = { enviado: 'Enviado', prueba: 'Prueba', error: 'Error', pendiente: 'Enviando', pausado: 'Pausado', descartado: 'No califica', revisar: 'Revisar' };
const QUALIFICATION: Record<string, string> = { calificado: 'Calificada', no_califica: 'No califica', revisar: 'Sin respuesta económica' };

export default function Conversiones() {
  const qc = useQueryClient();
  const [params, setParams] = useSearchParams();
  const clientId = params.get('client');
  const [editing, setEditing] = useState<string | null>(null);
  const [wizardStep, setWizardStep] = useState(0);
  const [selling, setSelling] = useState<CapiEvent | null>(null);
  const [saleValue, setSaleValue] = useState(0);
  const [busy, setBusy] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<CapiFlow | null>(null);

  const clients = useQuery({
    queryKey: ['capi-clients'], staleTime: 5 * 60_000,
    queryFn: async () => {
      const since = weekAgo();
      const [{ data: cs }, { data: fs }, { data: es }] = await Promise.all([
        supabase.from('clients').select('id, name, logo_url').order('name'),
        supabase.from('capi_flows').select('client_id, active'),
        supabase.from('capi_events').select('client_id, qualification_status').eq('kind', 'booking').eq('test', false).gte('created_at', since),
      ]);
      return (cs ?? []).map((c) => ({ ...c, flows: (fs ?? []).filter((f) => f.client_id === c.id), week: (es ?? []).filter((e) => e.client_id === c.id && (!e.qualification_status || e.qualification_status === 'calificado')).length }));
    },
  });
  const flows = useQuery({
    queryKey: ['capi-flows', clientId], enabled: !!clientId,
    queryFn: async () => (await supabase.from('capi_flows').select('*').eq('client_id', clientId!).order('created_at')).data ?? [],
  });
  const events = useQuery({
    queryKey: ['capi-events', clientId], enabled: !!clientId, refetchInterval: 30_000,
    queryFn: async () => (await supabase.from('capi_events').select('*').eq('client_id', clientId!).order('created_at', { ascending: false }).limit(60)).data ?? [],
  });

  const client = clients.data?.find((c) => c.id === clientId);
  const added = (clients.data ?? []).filter((c) => c.flows.length);
  const available = (clients.data ?? []).filter((c) => !c.flows.length && c.name.toLowerCase().includes(search.toLowerCase()));
  const addClient = async (id: string) => {
    const { data, error } = await supabase.from('capi_flows').insert({ client_id: id, ticket_value: 0, default_sale_value: 0 }).select('id').single();
    if (error) return toast.error('No se pudo agregar', { description: error.message });
    await qc.invalidateQueries({ queryKey: ['capi-clients'] });
    setAdding(false); setSearch(''); setParams({ client: id }); setEditing(data.id);
  };
  const editingFlow = (flows.data ?? []).find((f) => f.id === editing) ?? null;
  const stats = useMemo(() => {
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Costa_Rica' });
    const real = (events.data ?? []).filter((e) => !e.test && e.kind === 'booking' && (!e.qualification_status || e.qualification_status === 'calificado'));
    return (flowId: string) => {
      const mine = real.filter((e) => e.flow_id === flowId);
      return {
        today: mine.filter((e) => new Date(e.created_at).toLocaleDateString('en-CA', { timeZone: 'America/Costa_Rica' }) === today).length,
        week: mine.filter((e) => e.created_at >= weekAgo()).length,
      };
    };
  }, [events.data]);

  const newFlow = async () => {
    setBusy('new');
    try {
      const r = await capiInvoke({ action: 'create_flow', client_id: clientId! });
      if (r?.prefilled) toast.success('Flujo creado con la configuración del cliente', { description: r.calendly ? 'Calendly ya quedó conectado' : undefined });
      await qc.invalidateQueries({ queryKey: ['capi-flows'] }); qc.invalidateQueries({ queryKey: ['capi-clients'] });
      setEditing(r.flow_id);
    } catch (e: any) { toast.error('No se pudo crear', { description: e.message }); }
    finally { setBusy(null); }
  };
  const toggle = async (f: CapiFlow, active: boolean) => {
    const { error } = await supabase.from('capi_flows').update({ active }).eq('id', f.id);
    if (error) toast.error(error.message); else { qc.invalidateQueries({ queryKey: ['capi-flows'] }); qc.invalidateQueries({ queryKey: ['capi-clients'] }); }
  };
  const act = async (key: string, body: Record<string, unknown>, ok: string) => {
    setBusy(key);
    try { const r = await capiInvoke(body); if (r?.ok === false) toast.error(r.error); else toast.success(ok); }
    catch (e: any) { toast.error(e.message); } finally { setBusy(null); qc.invalidateQueries({ queryKey: ['capi-events'] }); }
  };

  const removeFlow = async () => {
    if (!deleting) return;
    setBusy('delete');
    try { await capiInvoke({ action: 'delete_flow', flow_id: deleting.id }); toast.success('Flujo eliminado'); setDeleting(null); }
    catch (e: any) { toast.error('No se pudo eliminar', { description: e.message }); }
    finally { setBusy(null); qc.invalidateQueries({ queryKey: ['capi-flows'] }); qc.invalidateQueries({ queryKey: ['capi-clients'] }); qc.invalidateQueries({ queryKey: ['capi-events'] }); }
  };

  return (
    <DashboardLayout>
      <AlertDialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar este flujo?</AlertDialogTitle>
            <AlertDialogDescription>Se borra solo este flujo y su actividad. La configuración del cliente (píxel, Calendly, valores) se guarda para crear flujos nuevos más rápido.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction disabled={busy === 'delete'} onClick={(e) => { e.preventDefault(); removeFlow(); }} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {busy === 'delete' ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Eliminar'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          {clientId && <Button variant="ghost" size="icon" aria-label="Volver a clientes" onClick={() => setParams({})}><ArrowLeft className="h-5 w-5" /></Button>}
          <div className="mr-auto">
            <h1 className="flex items-center gap-2 text-2xl font-bold"><Target className="h-6 w-6 text-primary" />{client ? client.name : 'Conversiones'}</h1>
            <p className="text-sm text-muted-foreground">{client ? 'Flujos que avisan a Meta' : 'Clientes con conversiones activas'}</p>
          </div>
          {clientId && <Button variant="outline" size="icon" aria-label="Refrescar" onClick={() => { flows.refetch(); events.refetch(); }}><RefreshCw className="h-4 w-4" /></Button>}
        </div>

        {!clientId && (
          clients.isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {added.map((c) => {
                const on = c.flows.some((f) => f.active);
                return (
                  <button key={c.id} type="button" onClick={() => setParams({ client: c.id })} className="capi-card capi-card-hover flex flex-col items-center gap-3 p-5 text-center">
                    {c.logo_url ? <img src={c.logo_url} alt="" className="h-12 w-12 rounded-xl object-contain" /> : <div className="h-12 w-12 rounded-xl bg-muted" />}
                    <span className="line-clamp-2 text-sm font-semibold">{c.name}</span>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className={`h-2 w-2 rounded-full ${on ? 'capi-pulse bg-primary' : 'bg-muted-foreground/40'}`} />
                      {on ? `${c.week} agendas · 7 días` : c.flows.length ? 'Pausado' : 'Sin configurar'}
                    </span>
                  </button>
                );
              })}
              <button type="button" onClick={() => setAdding(true)} className="capi-card capi-card-hover flex min-h-40 flex-col items-center justify-center gap-2 border-dashed p-5 text-muted-foreground">
                <Plus className="h-7 w-7" /><span className="text-sm font-medium">Agregar cliente</span>
              </button>
            </div>
          )
        )}

        {clientId && (
          <>
            <section className="space-y-3">
              <h2 className="text-lg font-semibold">Flujos</h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {(flows.data ?? []).map((f) => {
                  const s = stats(f.id);
                  return (
                    <div key={f.id} className="capi-card flex flex-col gap-4 p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-semibold">{f.name}</span>
                        <Switch aria-label="Flujo activo" checked={f.active} disabled={!f.pixel_id || !f.calendly_connected} onCheckedChange={(v) => toggle(f, v)} />
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1"><CalendarCheck className="h-4 w-4" />Calendly</span>
                        <ArrowRight className={`h-4 w-4 ${f.active ? 'text-primary' : 'text-muted-foreground'}`} />
                        <span className="rounded-full bg-primary/15 px-3 py-1 font-medium text-primary">Meta {f.booking_event}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div><p className="text-2xl font-bold tabular-nums">{s.today}</p><p className="text-xs text-muted-foreground">Hoy</p></div>
                        <div><p className="text-2xl font-bold tabular-nums">{s.week}</p><p className="text-xs text-muted-foreground">7 días</p></div>
                        <div><p className="text-2xl font-bold tabular-nums">{Number(f.booking_value).toLocaleString('es-CR')}</p><p className="text-xs text-muted-foreground">{f.currency}/agenda</p></div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{!f.calendly_connected ? 'Falta conectar Calendly' : !f.pixel_id ? 'Falta el píxel' : f.test_mode ? 'Modo prueba' : f.active ? 'En vivo' : 'Pausado'}</span>
                        <div className="flex gap-1">
                          <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-destructive" aria-label="Eliminar flujo" onClick={() => setDeleting(f)}><Trash2 className="h-4 w-4" /></Button>
                          <Button size="sm" variant="outline" onClick={() => { setWizardStep(0); setEditing(f.id); }}>Configurar</Button>
                        </div>
                      </div>
                      <Button variant="outline" className="w-full" onClick={() => { setWizardStep(3); setEditing(f.id); }}><FlaskConical className="mr-2 h-4 w-4" />Probar con Meta</Button>
                    </div>
                  );
                })}
                <button type="button" onClick={newFlow} className="capi-card capi-card-hover flex min-h-44 flex-col items-center justify-center gap-2 border-dashed p-5 text-muted-foreground">
                  <Plus className="h-7 w-7" /><span className="font-medium">Nuevo flujo</span>
                </button>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-lg font-semibold">Actividad</h2>
              {!(events.data ?? []).length ? <p className="capi-card p-5 text-sm text-muted-foreground">Todavía no hay eventos. Aparecen aquí apenas alguien agenda.</p> : (
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {(events.data ?? []).map((e) => (
                    <div key={e.id} className="capi-card flex flex-col gap-2 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-medium">{e.invitee_name ?? 'Sin nombre'}</span>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs ${e.status === 'error' ? 'bg-destructive/15 text-destructive' : e.status === 'enviado' ? 'bg-primary/15 text-primary' : 'bg-muted text-muted-foreground'}`}>{STATUS[e.status] ?? e.status}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{e.kind === 'sale' ? 'Venta cerrada' : e.event_type_name ?? 'Agenda'} · {crDate(e.created_at)}{e.canceled ? ' · cancelada' : ''}</p>
                      <p className="text-sm tabular-nums">{e.event_name} · {e.currency} {Number(e.value).toLocaleString('es-CR')}</p>
                      {e.qualification_status && <p className="text-xs text-muted-foreground">{QUALIFICATION[e.qualification_status] ?? e.qualification_status}{e.qualification_answer ? ` · ${e.qualification_answer}` : ''}</p>}
                      {e.error && <p className="text-xs text-destructive">{e.error}</p>}
                      <div className="flex gap-2">
                        {e.status === 'error' && <Button size="sm" variant="outline" disabled={busy === e.id} onClick={() => act(e.id, { action: 'retry', event_id: e.id }, 'Reenviado a Meta')}>Reintentar</Button>}
                        {e.kind === 'booking' && !e.test && !e.sold && e.source_uri && (!e.qualification_status || e.qualification_status === 'calificado') && (
                          <Button size="sm" variant="outline" onClick={() => { setSelling(e); setSaleValue(Number((flows.data ?? []).find((f) => f.id === e.flow_id)?.default_sale_value ?? 0)); }}>Marcar vendida</Button>
                        )}
                        {e.sold && <span className="text-xs text-primary">Vendida</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>

      <FlowWizard flow={editingFlow} open={!!editingFlow} initialStep={wizardStep} onOpenChange={(o) => !o && setEditing(null)} />

      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Agregar cliente</DialogTitle><DialogDescription>Solo aparecen aquí los clientes que agregues.</DialogDescription></DialogHeader>
          <Input aria-label="Buscar cliente" placeholder="Buscar cliente" value={search} onChange={(e) => setSearch(e.target.value)} />
          <div className="grid max-h-[50dvh] grid-cols-2 gap-2 overflow-y-auto">
            {available.map((c) => (
              <button key={c.id} type="button" onClick={() => addClient(c.id)} className="capi-card capi-card-hover flex items-center gap-2 p-3 text-left text-sm">
                {c.logo_url ? <img src={c.logo_url} alt="" className="h-8 w-8 rounded-lg object-contain" /> : <div className="h-8 w-8 rounded-lg bg-muted" />}
                <span className="line-clamp-2">{c.name}</span>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selling} onOpenChange={(o) => !o && setSelling(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader><DialogTitle>Marcar vendida</DialogTitle><DialogDescription>{selling?.invitee_name} · se avisa a Meta una sola vez.</DialogDescription></DialogHeader>
          <div className="space-y-1.5"><Label htmlFor="capi-sold-value">Monto ({selling?.currency})</Label><Input id="capi-sold-value" type="number" min={0} value={saleValue} onChange={(ev) => setSaleValue(Number(ev.target.value))} /></div>
          <Button disabled={busy === 'sale'} onClick={async () => { await act('sale', { action: 'mark_sold', event_id: selling!.id, value: saleValue }, 'Venta enviada a Meta'); setSelling(null); }}>
            {busy === 'sale' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Enviar venta</Button>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
