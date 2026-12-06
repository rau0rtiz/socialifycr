import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

// Ventana emergente de retorno: pasa el código de un solo uso a capi-admin y avisa a la ventana principal.
export default function CalendlyReturn() {
  const [message, setMessage] = useState('Terminando la conexión con Calendly…');
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const notify = (type: 'appUserConnectorOAuthComplete' | 'appUserConnectorOAuthFailed', extra: Record<string, unknown> = {}) => {
      window.opener?.postMessage({ type, connectorId: 'calendly', ...extra }, window.location.origin);
    };
    const fail = (reason: string, close = true) => { setMessage(reason); notify('appUserConnectorOAuthFailed', { reason }); if (close) window.close(); };
    if (params.get('success') !== 'true') return fail(params.get('error') ?? 'Calendly no terminó la autorización.');
    const code = params.get('code'); const flow = params.get('flow');
    if (!code) {
      if (params.get('offline_access_allowed') === 'false') return fail('La app de Calendly de la agencia necesita tener activado el acceso sin conexión.', false);
      return fail('Calendly no devolvió un código.');
    }
    if (!flow) return fail('Falta el flujo.');
    void supabase.functions.invoke('capi-admin', { body: { action: 'oauth_complete', flow_id: flow, code } }).then(async ({ data, error }) => {
      if (error) {
        let reason = 'No se pudo terminar la conexión.';
        try { const j = await (error as any).context?.json(); if (typeof j?.error === 'string') reason = j.error; } catch { /* */ }
        return fail(reason, false);
      }
      notify('appUserConnectorOAuthComplete', { account: data?.account ?? null });
      window.close();
    });
  }, []);
  return <div className="flex min-h-screen items-center justify-center p-6 text-center text-sm">{message}</div>;
}
