ALTER TABLE public.capi_client_setups
  ADD COLUMN qualify_economic_capacity boolean NOT NULL DEFAULT false;

UPDATE public.capi_client_setups
SET qualify_economic_capacity = true
WHERE client_id = '84881370-158e-4361-b58b-73940d6f9eea';