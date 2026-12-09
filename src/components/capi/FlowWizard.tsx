import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { CalendarCheck, Check, Loader2, MessageCircle, ShoppingBag , RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { bookingValueFrom } from '../../../supabase/functions/_shared/capi-core';
import { capiInvoke, type CapiFlow } from './capi-api';
import { ConversionTest } from './ConversionTest';
import { testCodeError } from '../../../supabase/functions/_shared/capi-test';

const STEPS = ['Origen', 'Qué cuenta', 'Qué recibe Meta', 'Probar y activar'];

export function FlowWizard({ flow, open, onOpenChange, initialStep = 0 }: { flow: CapiFlow | null; open: boolean; onOpenChange: (o: boolean) => void; initialStep?: number }) {
  const qc = useQueryClient();
  const [step, setStep] = useState(0);
  const [f, setF] = useState<CapiFlow | null>(flow);
  const [calToken, setCalToken] = useState('');
  const [metaToken, setMetaToken] = useState('');
  const [busy, setBusy] = useState<string | null>(null);
  useEffect(() => { if (open) { setF(flow); setStep(initialStep); setCalToken(''); setMetaToken(''); } }, [open, flow?.id, initialStep]);

  const types = useQuery({
    queryKey: ['capi-event-types', f?.id, f?.calendly_connected], enabled: open && !!f?.id && !!f?.calendly_connected,
    queryFn: () => { if (!f) throw new Error('Falta el flujo'); return capiInvoke({ action: 'event_types', flow_id: f.id }); },
  });
  if (!f) return null;
  const set = (patch: Partial<CapiFlow>) => setF({ ...f, ...patch });

  const save = async (patch: Partial<CapiFlow> = {}) => {
    const next = { ...f, ...patch };
    if (next.active && next.test_mode && testCodeError(next.test_event_code)) { toast.error('Pegá un código de prueba válido antes de activar.'); return false; }
    next.booking_value = bookingValueFrom(next.ticket_value, next.close_rate);
    const { id, client_id, created_at, updated_at, calendly_connected, calendly_account_name, meta_token_custom, ...rest } = next as any;
    const { error } = await supabase.from('capi_flows').update(rest).eq('id', f.id);
    if (error) { toast.error('No se pudo guardar', { description: error.message }); return false; }
    setF(next); qc.invalidateQueries({ queryKey: ['capi-flows'] }); return true;
  };

  const connect = async () => {
    setBusy('cal');
    try {
      const r = await capiInvoke({ action: 'connect_calendly', flow_id: f.id, token: calToken.trim() });
      toast.success(`Calendly conectado${r.account ? `: ${r.account}` : ''}`);
      set({ calendly_connected: true, calendly_account_name: r.account ?? null }); setCalToken('');
      qc.invalidateQueries({ queryKey: ['capi-flows'] });
    } catch (e: any) { toast.error(e.message); } finally { setBusy(null); }
  };
  const connectOAuth = async () => {
    const popup = window.open('', 'calendly-oauth', 'width=600,height=760');
    if (!popup) { toast.error('El navegador bloqueó la ventana. Permití ventanas emergentes.'); return; }
    setBusy('oauth');
    try {
      const r = await capiInvoke({ action: 'oauth_start', flow_id: f.id, origin: window.location.origin });
      const done = new Promise<string | null>((resolve, reject) => {
        const onMsg = (e: MessageEvent) => {
          if (e.origin !== window.location.origin || e.source !== popup || e.data?.connectorId !== 'calendly') return;
          cleanup();
          if (e.data.type === 'appUserConnectorOAuthComplete') resolve(e.data.account ?? null); else reject(new Error(e.data.reason ?? 'No se pudo conectar Calendly'));
        };
        const poll = window.setInterval(() => { if (popup.closed) { cleanup(); reject(new Error('Se cerró la ventana antes de terminar')); } }, 500);
        const cleanup = () => { window.removeEventListener('message', onMsg); window.clearInterval(poll); };
        window.addEventListener('message', onMsg);
      });
      popup.location.href = r.authorizationUrl;
      const account = await done;
      toast.success(`Calendly conectado${account ? `: ${account}` : ''}`);
      set({ calendly_connected: true, calendly_account_name: account });
      qc.invalidateQueries({ queryKey: ['capi-flows'] });
    } catch (e: any) { popup.close(); toast.error(e.message); } finally { setBusy(null); }
  };
  const saveMetaToken = async () => {
    setBusy('meta');
    try { await capiInvoke({ action: 'set_meta_token', flow_id: f.id, token: metaToken }); set({ meta_token_custom: !!metaToken.trim() }); setMetaToken(''); toast.success('Token guardado'); }
    catch (e: any) { toast.error(e.message); } finally { setBusy(null); }
  };
  const next = async () => { if (await save()) setStep((s) => Math.min(s + 1, 3)); };
  const finish = async () => { if (await save()) { toast.success(f.active ? 'Flujo activo' : 'Flujo guardado'); onOpenChange(false); } };
  const value = bookingValueFrom(f.ticket_value, f.close_rate);
  const items: { uri: string; name: string; active: boolean }[] = types.data?.items ?? [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[90dvh] flex-col overflow-hidden sm:max-w-xl">
        <DialogHeader className="shrink-0 pr-6">
          <DialogTitle>{f.name}</DialogTitle>
          <DialogDescription>Paso {step + 1} de 4 · {STEPS[step]}</DialogDescription>
        </DialogHeader>
        <div className="min-h-0 space-y-4 overflow-y-auto pr-1">
        <div className="flex gap-1.5">{STEPS.map((s, i) => (
          <Button key={s} type="button" variant="ghost" aria-label={s} onClick={() => setStep(i)} className={`h-2 min-w-0 flex-1 rounded-full p-0 ${i <= step ? 'bg-primary hover:bg-primary' : 'bg-muted hover:bg-muted'}`} />
        ))}</div>

        {step === 0 && (
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="capi-card flex flex-col items-center gap-2 border-primary p-4 text-center ring-2 ring-primary">
              <CalendarCheck className="h-7 w-7 text-primary" /><span className="font-semibold">Calendly</span><span className="text-xs text-muted-foreground">Agendas</span>
            </div>
            {[{ i: MessageCircle, n: 'WhatsApp' }, { i: ShoppingBag, n: 'Shopify' }].map(({ i: I, n }) => (
              <div key={n} className="capi-card flex flex-col items-center gap-2 p-4 text-center opacity-50"><I className="h-7 w-7" /><span className="font-semibold">{n}</span><span className="text-xs text-muted-foreground">Próximamente</span></div>
            ))}
            <div className="col-span-2 space-y-1.5"><Label htmlFor="capi-name">Nombre del flujo</Label><Input id="capi-name" value={f.name} onChange={(e) => set({ name: e.target.value })} /></div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4 pt-2">
            {f.calendly_connected ? (
              <div className="capi-card space-y-3 p-3 text-sm">
                <div className="flex items-center gap-3"><Check className="h-4 w-4 shrink-0 text-primary" /><span className="min-w-0 flex-1 truncate">Calendly conectado{f.calendly_account_name ? ` · ${f.calendly_account_name}` : ''}</span></div>
                <Button variant="outline" className="w-full" onClick={connectOAuth} disabled={busy === 'oauth'}>{busy === 'oauth' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}Volver a conectar Calendly</Button>
                <p className="text-xs text-muted-foreground">Usalo para dar permisos nuevos (por ejemplo, leer el formulario). Entrá con la cuenta del cliente y tocá «Permitir»; el flujo y sus ajustes se mantienen.</p>
              </div>
            ) : (
              <div className="space-y-3">
                <Button className="w-full" size="lg" onClick={connectOAuth} disabled={busy === 'oauth'}>{busy === 'oauth' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CalendarCheck className="mr-2 h-4 w-4" />}Conectar Calendly</Button>
                <p className="text-xs text-muted-foreground">Se abre Calendly: entrá con la cuenta del cliente y tocá «Permitir».</p>
                <details className="text-sm"><summary className="cursor-pointer text-muted-foreground">Usar token personal</summary>
              <div className="space-y-2 pt-2">
                <Label htmlFor="capi-cal-token">Token personal de Calendly del cliente</Label>
                <p className="text-xs text-muted-foreground">En su Calendly: Integraciones → API y webhooks → Generar token.</p>
                <div className="flex gap-2"><Input id="capi-cal-token" type="password" value={calToken} onChange={(e) => setCalToken(e.target.value)} />
                  <Button onClick={connect} disabled={calToken.trim().length < 20 || busy === 'cal'}>{busy === 'cal' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Conectar</Button></div>
              </div></details>
              </div>
            )}
            {f.calendly_connected && (
              <div className="space-y-2">
                <p className="text-sm font-medium">¿Qué citas cuentan como agenda?</p>
                <p className="text-xs text-muted-foreground">Sin marcar ninguna, cuentan todas.</p>
                {types.isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : items.map((t) => (
                  <label key={t.uri} className="capi-card flex cursor-pointer items-center gap-3 p-3 text-sm">
                    <Checkbox checked={f.calendly_event_types.includes(t.uri)} onCheckedChange={(c) => set({ calendly_event_types: c ? [...f.calendly_event_types, t.uri] : f.calendly_event_types.filter((u) => u !== t.uri) })} />
                    <span className="flex-1">{t.name}</span>{!t.active && <span className="text-xs text-muted-foreground">inactivo</span>}
                  </label>
                ))}
                {types.data?.error && <p className="text-sm text-destructive">{types.data.error}</p>}
              </div>
            )}
            {f.calendly_connected && (
              <label className="capi-card flex cursor-pointer items-center justify-between gap-4 p-4">
                <span><span className="block text-sm font-medium">Filtrar por capacidad económica</span><span className="mt-1 block text-xs text-muted-foreground">Solo se envía {f.booking_event} si la respuesta no indica que no puede pagar. Si falta, la agenda queda para revisión.</span></span>
                <Switch checked={f.qualify_economic_capacity} onCheckedChange={(v) => set({ qualify_economic_capacity: v })} />
              </label>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-4 pt-2 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2"><Label htmlFor="capi-pixel">ID del píxel / dataset de Meta</Label><Input id="capi-pixel" inputMode="numeric" value={f.pixel_id ?? ''} onChange={(e) => set({ pixel_id: e.target.value.replace(/\D/g, '') })} /></div>
            <div className="space-y-1.5"><Label>Evento al agendar</Label>
              <Select value={f.booking_event} onValueChange={(v) => set({ booking_event: v })}><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="Purchase">Purchase</SelectItem><SelectItem value="Schedule">Schedule</SelectItem><SelectItem value="Lead">Lead</SelectItem></SelectContent></Select></div>
            <div className="space-y-1.5"><Label>Moneda</Label>
              <Select value={f.currency} onValueChange={(v) => set({ currency: v })}><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="USD">USD</SelectItem><SelectItem value="CRC">CRC</SelectItem></SelectContent></Select></div>
            <div className="space-y-1.5"><Label htmlFor="capi-ticket">Ticket de venta</Label><Input id="capi-ticket" type="number" min={0} value={f.ticket_value} onChange={(e) => set({ ticket_value: Number(e.target.value) })} /></div>
            <div className="space-y-1.5"><Label htmlFor="capi-rate">% de cierre</Label><Input id="capi-rate" type="number" min={0} max={100} value={f.close_rate} onChange={(e) => set({ close_rate: Number(e.target.value) })} /></div>
            <div className="capi-card flex items-center justify-between p-4 sm:col-span-2">
              <span className="text-sm text-muted-foreground">Valor por agenda</span>
              <span className="text-2xl font-bold tabular-nums">{f.currency} {value.toLocaleString('es-CR')}</span>
            </div>
            <div className="space-y-1.5"><Label htmlFor="capi-sale-event">Evento de venta cerrada</Label><Input id="capi-sale-event" value={f.sale_event} onChange={(e) => set({ sale_event: e.target.value.replace(/[^A-Za-z0-9_]/g, '') })} /></div>
            <div className="space-y-1.5"><Label htmlFor="capi-sale-value">Monto de venta sugerido</Label><Input id="capi-sale-value" type="number" min={0} value={f.default_sale_value} onChange={(e) => set({ default_sale_value: Number(e.target.value) })} /></div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="capi-meta-token">Token de la API de Conversiones (opcional)</Label>
              <p className="text-xs text-muted-foreground">{f.meta_token_custom ? 'Usando token propio del cliente.' : 'Se usa la conexión Meta de la agencia. Si el píxel no es accesible, pegá aquí el token del cliente.'}</p>
              <div className="flex gap-2"><Input id="capi-meta-token" type="password" value={metaToken} onChange={(e) => setMetaToken(e.target.value)} />
                <Button variant="outline" onClick={saveMetaToken} disabled={busy === 'meta' || (!metaToken.trim() && !f.meta_token_custom)}>{metaToken.trim() ? 'Guardar' : 'Quitar'}</Button></div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 pt-2">
            <ConversionTest key={f.id} flow={f} onCodeSaved={(code) => set({ test_event_code: code })} onPrepareCalendly={() => save({ active: true, test_mode: true })} />
            <details className="border-t border-border pt-4"><summary className="cursor-pointer text-sm font-semibold">Activación y modo del flujo</summary><div className="space-y-3 pt-3">
            <label className="capi-card flex items-center justify-between p-4"><span><span className="block font-medium">Modo prueba</span><span className="text-xs text-muted-foreground">Las agendas reales van al panel de prueba, no a la campaña.</span></span>
              <Switch checked={f.test_mode} onCheckedChange={(v) => set({ test_mode: v })} /></label>
            <label className="capi-card flex items-center justify-between p-4"><span><span className="block font-medium">Flujo activo</span><span className="text-xs text-muted-foreground">Enviar cada agenda nueva a Meta.</span></span>
              <Switch checked={f.active} disabled={!f.pixel_id || !f.calendly_connected} onCheckedChange={(v) => set({ active: v })} /></label>
            </div></details>
          </div>
        )}

        <div className="flex justify-between pt-2">
          <Button variant="ghost" onClick={() => (step ? setStep(step - 1) : onOpenChange(false))}>{step ? 'Atrás' : 'Cerrar'}</Button>
          {step < 3 ? <Button onClick={next}>Siguiente</Button> : <Button onClick={finish}>Guardar</Button>}
        </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
