-- Run this in Supabase Dashboard → SQL Editor to allow 'agent' in buyer_type.
-- Required if your novella_leads table already exists with the previous constraint.

alter table public.novella_leads
  drop constraint if exists novella_leads_buyer_type_check;

alter table public.novella_leads
  add constraint novella_leads_buyer_type_check
  check (buyer_type in ('end-user', 'investor', 'agent'));
