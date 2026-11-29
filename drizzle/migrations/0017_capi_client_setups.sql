CREATE TABLE public.capi_client_setups (
  client_id uuid PRIMARY KEY REFERENCES public.clients(id) ON DELETE CASCADE,
  pixel_id text,
  test_event_code text,
  booking_event text,
  ticket_value numeric,
  close_rate numeric,
  booking_value numeric,
  sale_event text,
  default_sale_value numeric,
  currency text,
  calendly_token text,
  meta_token text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.capi_client_setups TO service_role;
ALTER TABLE public.capi_client_setups ENABLE ROW LEVEL SECURITY;