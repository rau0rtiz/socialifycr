CREATE TABLE public.capi_flows (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id uuid NOT NULL REFERENCES public.clients(id) ON DELETE CASCADE,
  name text NOT NULL DEFAULT 'Agendas de Calendly',
  source text NOT NULL DEFAULT 'calendly',
  active boolean NOT NULL DEFAULT false,
  test_mode boolean NOT NULL DEFAULT true,
  test_event_code text,
  pixel_id text,
  booking_event text NOT NULL DEFAULT 'Purchase',
  ticket_value numeric NOT NULL DEFAULT 0,
  close_rate numeric NOT NULL DEFAULT 10,
  booking_value numeric NOT NULL DEFAULT 0,
  sale_event text NOT NULL DEFAULT 'VentaCerrada',
  default_sale_value numeric NOT NULL DEFAULT 0,
  currency text NOT NULL DEFAULT 'USD',
  calendly_event_types text[] NOT NULL DEFAULT '{}',
  calendly_account_name text,
  calendly_connected boolean NOT NULL DEFAULT false,
  meta_token_custom boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX capi_flows_client_id_idx ON public.capi_flows (client_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.capi_flows TO authenticated;
GRANT ALL ON public.capi_flows TO service_role;
ALTER TABLE public.capi_flows ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Agency manages capi flows" ON public.capi_flows FOR ALL TO authenticated
  USING ((select public.is_agency_member((select auth.uid())))) WITH CHECK ((select public.is_agency_member((select auth.uid()))));
CREATE TRIGGER trg_capi_flows_updated BEFORE UPDATE ON public.capi_flows FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TABLE public.capi_secrets (
  flow_id uuid PRIMARY KEY REFERENCES public.capi_flows(id) ON DELETE CASCADE,
  calendly_token text,
  calendly_signing_key text,
  calendly_subscription_uri text,
  meta_token text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.capi_secrets TO service_role;
ALTER TABLE public.capi_secrets ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.capi_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  flow_id uuid NOT NULL REFERENCES public.capi_flows(id) ON DELETE CASCADE,
  client_id uuid NOT NULL REFERENCES public.clients(id) ON DELETE CASCADE,
  kind text NOT NULL DEFAULT 'booking',
  event_id text NOT NULL UNIQUE,
  event_name text NOT NULL,
  value numeric NOT NULL DEFAULT 0,
  currency text NOT NULL DEFAULT 'USD',
  status text NOT NULL DEFAULT 'pendiente',
  test boolean NOT NULL DEFAULT false,
  canceled boolean NOT NULL DEFAULT false,
  sold boolean NOT NULL DEFAULT false,
  invitee_name text,
  invitee_email text,
  invitee_phone text,
  event_type_name text,
  scheduled_at timestamptz,
  source_uri text,
  meta_response jsonb,
  error text,
  sent_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX capi_events_flow_created_idx ON public.capi_events (flow_id, created_at DESC);
CREATE INDEX capi_events_client_created_idx ON public.capi_events (client_id, created_at DESC);
GRANT SELECT ON public.capi_events TO authenticated;
GRANT ALL ON public.capi_events TO service_role;
ALTER TABLE public.capi_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Agency reads capi events" ON public.capi_events FOR SELECT TO authenticated
  USING ((select public.is_agency_member((select auth.uid()))));