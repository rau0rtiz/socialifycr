import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';

export type CapiFlow = Tables<'capi_flows'>;
export type CapiEvent = Tables<'capi_events'>;

export const capiInvoke = async (body: Record<string, unknown>) => {
  const { data, error } = await supabase.functions.invoke('capi-admin', { body });
  if (error) {
    let msg = error.message;
    if (error instanceof FunctionsHttpError) {
      try { const j = await error.context.json(); msg = typeof j.error === 'string' ? j.error : JSON.stringify(j.error); } catch { /* */ }
    }
    throw new Error(msg);
  }
  return data;
};
