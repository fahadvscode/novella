-- Run this in Supabase Dashboard → SQL Editor to create the novella_leads table.

create table if not exists public.novella_leads (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text,
  buyer_type text not null check (buyer_type in ('end-user', 'investor', 'agent')),
  home_interest text not null check (home_interest in ('38', '41', '50')),
  consent boolean not null default true,
  lead_type text default 'registration',
  created_at timestamptz not null default now()
);

-- Allow anonymous inserts (so the lead form can submit from the browser)
alter table public.novella_leads enable row level security;

create policy "Allow anonymous insert"
  on public.novella_leads
  for insert
  to anon
  with check (true);

-- Optional: only allow service role to read (so leads aren’t public)
create policy "Only service role can read"
  on public.novella_leads
  for select
  to service_role
  using (true);
