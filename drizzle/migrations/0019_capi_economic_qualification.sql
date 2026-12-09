ALTER TABLE public.capi_flows
  ADD COLUMN qualify_economic_capacity boolean NOT NULL DEFAULT false;

ALTER TABLE public.capi_events
  ADD COLUMN qualification_status text,
  ADD COLUMN qualification_answer text;

UPDATE public.capi_flows
SET qualify_economic_capacity = true
WHERE id = '1851d4b3-3cb2-41d0-bf77-26ae42406c7f';