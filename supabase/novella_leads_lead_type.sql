-- Run this in Supabase Dashboard → SQL Editor to add lead_type support.
-- This lets you distinguish between general registration leads and price list requests.

alter table public.novella_leads
  add column if not exists lead_type text default 'registration';

-- Optional: backfill existing rows
update public.novella_leads
  set lead_type = 'registration'
  where lead_type is null;
