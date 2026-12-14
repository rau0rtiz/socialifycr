CREATE TABLE public.external_bot_bridge (
  id text PRIMARY KEY,
  enabled boolean NOT NULL DEFAULT false,
  webhook_url text,
  signing_secret text,
  send_token_sha256 text,
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.external_bot_bridge ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.external_bot_bridge FROM anon, authenticated;